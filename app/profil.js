// Profil-Seite ohne laufende App: spielt der normalen Spieler-Seite (public/index.html) die Verbindung zum PC vor.
// Daten kommen verschlüsselt aus dem öffentlichen Repo quiz-party-profile, Änderungen gehen in den Briefkasten (siehe profil-netz.js).
(() => {
  const q = new URLSearchParams(location.search), local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const owner = (local && q.get('owner')) || location.hostname.split('.')[0], RAW = (local && q.get('raw')) || 'https://raw.githubusercontent.com', RELAY = (local && q.get('relay')) || 'https://ntfy.sh', NS = 'quizparty-yugito11';
  if (!q.get('profil')) { q.set('profil', '1'); history.replaceState(null, '', location.pathname + '?' + q + location.hash); }
  const rd = (k, d = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const enc = new TextEncoder(), hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''), unhex = (h) => Uint8Array.from(h.match(/../g), (x) => parseInt(x, 16));
  const sha = (x) => crypto.subtle.digest('SHA-256', enc.encode(x)), key = (raw) => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  const pipe = async (buf, S) => new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(S)).arrayBuffer());
  async function unseal(raw, b64) { const b = Uint8Array.from(atob(b64.trim()), (c) => c.charCodeAt(0)); return JSON.parse(new TextDecoder().decode(await pipe(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, await key(raw), b.slice(12)), new DecompressionStream('gzip')))); }
  async function seal(raw, o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(raw), await pipe(enc.encode(JSON.stringify(o)), new CompressionStream('gzip')))); return btoa(String.fromCharCode(...iv, ...c)); }
  const real = window.fetch.bind(window), get = async (p) => { const r = await real(`${RAW}/${owner}/quiz-party-profile/HEAD/${p}`, { cache: 'no-cache' }); if (r.status === 404) return null; if (!r.ok) throw new Error('GitHub antwortet nicht'); return r.text(); };
  const O = (window.QP_OFF = { data: null, me: null, why: '' }), same = (n) => O.data && String(n || '').trim().toLowerCase() === O.data.name.toLowerCase();

  O.ready = (async () => {
    try {
      const link = location.hash.match(/k=([a-f0-9]{40})\.([a-f0-9]{64})/); // Link von einem anderen Gerät
      if (link) { wr('qp-pk', { id: link[1], k: link[2] }); history.replaceState(null, '', location.pathname + location.search); }
      const dev = localStorage.getItem('qp-dev'); let me = null;
      if (/^[a-f0-9]{32}$/.test(dev || '')) { const dk = hex(await sha(dev)).slice(0, 32), t = await get('g/' + hex(await sha('qp-g:' + dk)).slice(0, 40)); if (t) me = await unseal(await sha('qp-k:' + dk), t); }
      if (link || !me) me = rd('qp-pk') || me; if (!me) return void (O.why = 'neu');
      const t = await get('p/' + me.id); if (!t) return void (O.why = 'neu');
      let s = JSON.stringify(await unseal(unhex(me.k), t)); const imgs = JSON.parse(s).imgs || {};
      const d = JSON.parse(s, (_k, v) => (typeof v === 'string' && imgs[v]) || v); O.me = me; O.data = d;
      wr('qp-post', rd('qp-post', []).filter((x) => x.p !== me.id || !d.mail.includes(x.op.id))); // vom PC übernommen
      for (const x of rd('qp-post', [])) if (x.p === me.id) apply(x.op);
      wr('qp-name', d.name); if (d.av) wr('qp-av', d.av);
      if (d.look) { document.documentElement.dataset.design = d.look.d === 'show' ? 'show' : 'classic'; }
    } catch (e) { O.why = 'netz'; console.warn(e); }
  })();
  const waiting = () => (O.me ? rd('qp-post', []).filter((x) => x.p === O.me.id).length : 0);

  // Änderung sofort hier zeigen, der PC rechnet sie später genauso nach
  function apply(o) {
    const d = O.data, st = d.st;
    if (o.av) { d.av = o.av; const img = st.av?.img; st.av = d.vit.av = img ? { ...o.av, img } : { ...o.av }; }
    if (o.title) { const L = st.myTitles || [], x = L.find((y) => y.t === o.title.title); if (x) { if (o.title.main !== undefined) { for (const y of L) y.main = false; x.main = o.title.main; if (o.title.main) x.on = true; } else { x.on = o.title.on; if (!x.on) x.main = false; } st.title = (L.find((y) => y.main && y.on) || L.find((y) => y.on))?.t || null; } }
    if (o.shop && st.shop) { const I = st.shop.items, x = I.find((y) => y.k === o.shop.k); if (!x) return;
      if (o.shop.buy) { if (x.own || st.shop.bal < x.price) return; x.own = true; st.shop.bal -= x.price; st.shop.spent += x.price; if (x.set) d.x.push(x.k); }
      if (x.set) { x.on = x.own; return; } const on = o.shop.buy || o.shop.on; if (on) for (const y of I) if (y.kind === x.kind) y.on = false; x.on = !!on; }
  }
  async function send(op) {
    const o = { ...op, t: Date.now(), id: `${Date.now()}-${hex(crypto.getRandomValues(new Uint8Array(4)))}` };
    const msg = JSON.stringify({ p: O.me.id, d: await seal(unhex(O.me.k), o) }), x = { t: o.t, p: O.me.id, op: o, msg, sent: 0 };
    apply(o); wr('qp-post', [...rd('qp-post', []), x]); bar();
    real(`${RELAY}/${NS}-post`, { method: 'POST', body: msg }).then((r) => { if (r.ok) wr('qp-post', rd('qp-post', []).map((y) => (y.op.id === o.id ? { ...y, sent: Date.now() } : y))); }).catch(() => {}); // klappt es nicht, schickt die Beitrittsseite es beim nächsten Besuch nochmal
  }
  O.shop = async (k, use) => { const S = O.data.st.shop, x = S.items.find((y) => y.k === k); if (!use && S.bal < x.price) { toast(`Dir fehlen noch ${x.price - S.bal} Taler`); return null; } await send({ shop: use ? { k, on: !x.on } : { k, buy: true } }); if (!use) toast(`${x.n} gekauft`, true); return { shop: S }; };
  function bar() { const b = document.getElementById('poff'); if (b) b.innerHTML = barHtml(); }
  const barHtml = () => { const n = waiting(), at = new Date(O.data.at); return `${icon(n ? 'rotate-ccw' : 'check')}<span><b>${n ? `${n} Änderung${n > 1 ? 'en' : ''} vorgemerkt` : 'Quiz Party läuft gerade nicht'}</b><small>${n ? 'Wird übernommen, sobald Quiz Party beim Gamemaster wieder läuft.' : `Stand vom ${at.toLocaleDateString('de-AT')}, ${at.toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' })} Uhr. Ansehen und anpassen geht trotzdem.`}</small></span>`; };

  O.home = async () => {
    main.innerHTML = `<div class="hero">${LOGO}<h1>Mein Profil</h1><p class="muted">Wird geladen …</p></div>`; await O.ready;
    const back = `<button type="button" class="ghost" id="prb">${icon('arrow-right')}Zum Spiel (PIN eingeben)</button>`, go = () => (document.getElementById('prb').onclick = () => (location.href = './' + (local ? '?' + new URLSearchParams([...q].filter(([k]) => k !== 'profil')) : '')));
    if (!O.data) { main.innerHTML = `<div class="hero">${LOGO}<h1>Mein Profil</h1><p class="muted">${O.why === 'netz' ? 'Dein Profil lässt sich gerade nicht laden. Bist du mit dem Internet verbunden?' : 'Dieses Gerät kennt dein Profil noch nicht. Spiel hier einmal über die Beitrittsseite mit, danach siehst du es immer. Oder kopier dir auf einem Gerät, auf dem es schon geht, den Link.'}</p></div><div class="form">${back}</div>`; return go(); }
    const n = O.data.name, on = (id, f) => (document.getElementById(id).onclick = f);
    main.innerHTML = `<div class="hero"><span class="avatar xl face">${avatarSvg(O.data.st.av || { s: 0, c: 0, e: 0, m: 0, h: 0 })}</span><h1>${esc(n)}</h1></div><div id="poff" class="poff">${barHtml()}</div>
      <div class="form"><button class="primary" id="prs">${icon('star')}Statistik, Titel & Shop</button><button class="ghost" id="pra">${icon('square-pen')}Avatar ändern</button><button class="ghost" id="prv">${icon('trophy')}Pokal-Vitrine</button><button class="ghost" id="prl">${icon('copy')}Link für ein anderes Gerät</button>${back}</div>`;
    go(); on('prs', () => openStats(n, { solo: true })); on('pra', () => profAvatar(n, () => O.home())); on('prv', () => pvShow(n));
    on('prl', async () => { const u = location.origin + location.pathname + `?profil=1#k=${O.me.id}.${O.me.k}`; try { await navigator.clipboard.writeText(u); toast('Link kopiert – nur für dich, wer ihn hat, kann dein Profil ändern', true); } catch { toast('Kopieren geht in diesem Browser nicht'); } });
  };

  // „Server“
  const json = (o) => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } });
  window.fetch = async (u, opt = {}) => {
    const url = new URL(String(u?.url || u), location.href); if (url.origin !== location.origin || !url.pathname.startsWith('/api/')) return real(u, opt);
    const p = url.pathname, n = url.searchParams.get('name');
    if (p === '/api/info') { await O.ready; const l = O.data?.look; return json({ design: l?.d || 'classic', theme: { preset: l?.p || 'none' } }); }
    if (p === '/api/profile/stats') return json(same(n) ? O.data.st : null);
    if (p === '/api/vitrine') return json(same(n) ? O.data.vit : null);
    if (p === '/api/profile/avatar') {
      const b = JSON.parse(opt.body || '{}'); if (!same(b.name)) return json({ error: 'Ohne laufende App geht nur dein eigenes Profil' });
      if (b.av) await send({ av: b.av }); if (b.title) await send({ title: b.title });
      return json({ ok: true, name: O.data.name, av: O.data.av, img: !!O.data.st.av?.img, x: O.data.x, titles: O.data.st.myTitles });
    }
    return json({});
  };
  window.io = () => ({ id: '', connected: false, io: { on() {} }, on(ev, f) { if (ev === 'connect') setTimeout(f, 0); }, off() {}, emit(_e, ...a) { const f = a.at(-1); if (typeof f === 'function') f({ error: 'Quiz Party läuft gerade nicht' }); } });
})();
