// Gemeinsame Helfer für Gamemaster, Anzeige und Spieler
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function save(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} }

// ---------- Icons (Lucide, ISC-Lizenz) ----------
const ICONS = {"coins": "<circle cx=\"8\" cy=\"8\" r=\"6\" /> <path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\" /> <path d=\"M7 6h1v4\" /> <path d=\"m16.71 13.88.7.71-2.82 2.82\" />", "medal": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /> <path d=\"M11 12 5.12 2.2\" /> <path d=\"m13 12 5.88-9.8\" /> <path d=\"M8 7h8\" /> <circle cx=\"12\" cy=\"17\" r=\"5\" /> <path d=\"M12 18v-2h-.5\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "disc-3": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M6 12c0-1.7.7-3.2 1.8-4.2\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M18 12c0 1.7-.7 3.2-1.8 4.2\" />", "scroll-text": "<path d=\"M15 12h-5\" /> <path d=\"M15 8h-5\" /> <path d=\"M19 17V5a2 2 0 0 0-2-2H4\" /> <path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\" />", "swords": "<polyline points=\"14.5 17.5 3 6 3 3 6 3 17.5 14.5\" /> <line x1=\"13\" x2=\"19\" y1=\"19\" y2=\"13\" /> <line x1=\"16\" x2=\"20\" y1=\"16\" y2=\"20\" /> <line x1=\"19\" x2=\"21\" y1=\"21\" y2=\"19\" /> <polyline points=\"14.5 6.5 18 3 21 3 21 6 17.5 9.5\" /> <line x1=\"5\" x2=\"9\" y1=\"14\" y2=\"18\" /> <line x1=\"7\" x2=\"4\" y1=\"17\" y2=\"20\" /> <line x1=\"3\" x2=\"5\" y1=\"19\" y2=\"21\" />", "arrow-up": "<path d=\"m5 12 7-7 7 7\" /> <path d=\"M12 19V5\" />", "arrow-down": "<path d=\"M12 5v14\" /> <path d=\"m19 12-7 7-7-7\" />", "arrow-up-down": "<path d=\"m21 16-4 4-4-4\" /> <path d=\"M17 20V4\" /> <path d=\"m3 8 4-4 4 4\" /> <path d=\"M7 4v16\" />", "mic": "<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "message-square": "<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" />", "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />", "download": "<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />", "trash-2": "<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "upload": "<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />", "monitor": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />", "volume-2": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />", "volume-x": "<path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\" /> <path d=\"m16.5 14.5 5-5\" /> <path d=\"m16.5 9.5 5 5\" />", "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" /> <circle cx=\"6\" cy=\"19\" r=\"3\" />", "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />", "arrow-up-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 12-4-4-4 4\" /> <path d=\"M12 16V8\" />", "flag": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />", "timer": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />", "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\" /> <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /> <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /> <path d=\"m2 2 20 20\" />", "log-out": "<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /> <path d=\"M4 22h16\" /> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "settings-2": "<path d=\"M14 17H5\" /> <path d=\"M19 7h-9\" /> <circle cx=\"17\" cy=\"17\" r=\"3\" /> <circle cx=\"7\" cy=\"7\" r=\"3\" />", "keyboard": "<path d=\"M10 8h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M14 8h.01\" /> <path d=\"M16 12h.01\" /> <path d=\"M18 8h.01\" /> <path d=\"M6 8h.01\" /> <path d=\"M7 16h10\" /> <path d=\"M8 12h.01\" /> <rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" />", "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />", "shuffle": "<path d=\"m18 14 4 4-4 4\" /> <path d=\"m18 2 4 4-4 4\" /> <path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /> <path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /> <path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />", "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />", "layout-grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />", "radio": "<path d=\"M16.247 7.761a6 6 0 0 1 0 8.478\" /> <path d=\"M19.075 4.933a10 10 0 0 1 0 14.134\" /> <path d=\"M4.925 19.067a10 10 0 0 1 0-14.134\" /> <path d=\"M7.753 16.239a6 6 0 0 1 0-8.478\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "square-pen": "<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\" /> <path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\" />", "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "file-down": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\" />", "list-checks": "<path d=\"M13 5h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 19h8\" /> <path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" />", "type": "<path d=\"M12 4v16\" /> <path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\" /> <path d=\"M9 20h6\" />", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />", "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "undo-2": "<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />", "crown": "<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /> <path d=\"M5 21h14\" />", "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "skull": "<path d=\"m12.5 17-.5-1-.5 1h1z\" /> <path d=\"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z\" /> <circle cx=\"15\" cy=\"12\" r=\"1\" /> <circle cx=\"9\" cy=\"12\" r=\"1\" />", "vote": "<path d=\"m9 12 2 2 4-4\" /> <path d=\"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z\" /> <path d=\"M22 19H2\" />", "timer-off": "<path d=\"M10 2h4\" /> <path d=\"M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7\" /> <path d=\"M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2\" /> <path d=\"m2 2 20 20\" /> <path d=\"M12 12v-2\" />", "flame": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\" />", "half": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a10 10 0 0 1 0 20z\" fill=\"currentColor\" />", "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "skip-forward": "<path d=\"M21 4v16\" /> <path d=\"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z\" />", "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />", "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />"};
Object.assign(ICONS, { // weitere Lucide-Symbole
  "wand-sparkles": "<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\" /> <path d=\"m14 7 3 3\" /> <path d=\"M5 6v4\" /> <path d=\"M19 14v4\" /> <path d=\"M10 2v2\" /> <path d=\"M7 8H3\" /> <path d=\"M21 16h-4\" /> <path d=\"M11 3H9\" />",
  "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />",
  "gavel": "<path d=\"m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8\" /> <path d=\"m16 16 6-6\" /> <path d=\"m8 8 6-6\" /> <path d=\"m9 7 8 8\" /> <path d=\"m21 11-8-8\" />",
  "dices": "<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\" /> <path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\" /> <path d=\"M6 18h.01\" /> <path d=\"M10 14h.01\" /> <path d=\"M15 6h.01\" /> <path d=\"M18 9h.01\" />",
  "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />",
  "scan-eye": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <circle cx=\"12\" cy=\"12\" r=\"1\" /> <path d=\"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0\" />",
  "puzzle": "<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />",
  "brain": "<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\" /> <path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\" /> <path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\" /> <path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\" /> <path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\" /> <path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\" /> <path d=\"M19.938 10.5a4 4 0 0 1 .585.396\" /> <path d=\"M6 18a4 4 0 0 1-1.967-.516\" /> <path d=\"M19.967 17.484A4 4 0 0 1 18 18\" />",
  "cpu": "<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\" /> <rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\" /> <path d=\"M15 2v2\" /> <path d=\"M15 20v2\" /> <path d=\"M2 15h2\" /> <path d=\"M2 9h2\" /> <path d=\"M20 15h2\" /> <path d=\"M20 9h2\" /> <path d=\"M9 2v2\" /> <path d=\"M9 20v2\" />",
  "link": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\" /> <path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\" />",
  "drama": "<path d=\"M10 11h.01\" /> <path d=\"M14 6h.01\" /> <path d=\"M18 6h.01\" /> <path d=\"M6.5 13.1h.01\" /> <path d=\"M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3\" /> <path d=\"M17.4 9.9c-.8.8-2 .8-2.8 0\" /> <path d=\"M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7\" /> <path d=\"M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4\" />",
  "gem": "<path d=\"M6 3h12l4 6-10 13L2 9Z\" /> <path d=\"M11 3 8 9l4 13 4-13-3-6\" /> <path d=\"M2 9h20\" />",
  "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />",
  "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\" />",
  "trending-down": "<polyline points=\"22 17 13.5 8.5 8.5 13.5 2 7\" /> <polyline points=\"16 17 22 17 22 11\" />",
  "trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" /> <polyline points=\"16 7 22 7 22 13\" />",
  "megaphone": "<path d=\"m3 11 18-5v12L3 14v-3z\" /> <path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\" />",
  "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" />  <path d=\"M12 8v13\" />  <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" />  <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />", "ghost": "<path d=\"M9 10h.01\" /> <path d=\"M15 10h.01\" /> <path d=\"M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z\" />", "rocket": "<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\" /> <path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\" /> <path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\" /> <path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" />", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />", "hourglass": "<path d=\"M5 22h14\" /> <path d=\"M5 2h14\" /> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />", "party-popper": "<path d=\"M5.8 11.3 2 22l10.7-3.79\" /> <path d=\"M4 3h.01\" /> <path d=\"M22 8h.01\" /> <path d=\"M15 2h.01\" /> <path d=\"M22 20h.01\" /> <path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\" /> <path d=\"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17\" /> <path d=\"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7\" /> <path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\" />",
  laugh: '<circle cx="12" cy="12" r="10" /> <path d="M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" />',
  'cloud-rain': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /> <path d="M16 14v6" /> <path d="M8 14v6" /> <path d="M12 16v6" />',
  coins: '<circle cx="8" cy="8" r="6" /> <path d="M18.09 10.37A6 6 0 1 1 10.34 18" /> <path d="M7 6h1v4" /> <path d="m16.71 13.88.7.71-2.82 2.82" />',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />',
  bot: '<path d="M12 8V4H8" /> <rect width="16" height="12" x="4" y="8" rx="2" /> <path d="M2 14h2" /> <path d="M20 14h2" /> <path d="M15 13v2" /> <path d="M9 13v2" />',
  medal: '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" /> <path d="M11 12 5.12 2.2" /> <path d="m13 12 5.88-9.8" /> <path d="M8 7h8" /> <circle cx="12" cy="17" r="5" />',
  calendar: '<path d="M8 2v4" /> <path d="M16 2v4" /> <rect width="18" height="18" x="3" y="4" rx="2" /> <path d="M3 10h18" />',
  coffee: '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />',
  gauge: '<path d="m12 14 4-4" /> <path d="M3.34 19a10 10 0 1 1 17.32 0" />',
});
function icon(name, cls = '') {
  const p = ICONS[name];
  if (!p) return '';
  return `<span class="ico ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
}
// Bildmarke: stilisierte Spielbrett-Kachel
const LOGO = `<svg class="mark" viewBox="0 0 30 22" aria-hidden="true"><path d="M6 0h10l-6 22H0z" fill="#ffd23f"/><path d="M19 0h11l-6 22H13z" fill="#3346f0"/></svg>`;
// Desktop-App erkennen (eigene Titelleiste)
if (/Electron/.test(navigator.userAgent)) document.documentElement.classList.add('is-app');

let toastTimer;
// Zahlen auf Deutsch (Österreich): Tausendertrennung erst ab 5 Stellen – sonst wird aus 2005 „2 005“
const nfmt = (v, o = {}) => Number(v).toLocaleString('de-AT', { maximumFractionDigits: 2, ...o, useGrouping: o.useGrouping === false ? false : Math.abs(Number(v)) >= 10000 });
function toast(msg, ok) {
  const t = document.getElementById('toast');
  if (!t) return console.warn(msg); // kein Popup (Besitzer-Wunsch)
  t.innerHTML = icon(ok ? 'check' : 'circle-help') + `<span>${esc(msg)}</span>`;
  t.classList.toggle('ok', !!ok);
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
}

// Meldung mit "Rückgängig"-Knopf (statt "Bist du sicher?"-Abfragen)
function toastUndo(msg, undo) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = `<span>${esc(msg)}</span><button class="sm" style="margin-left:8px">Rückgängig</button>`;
  t.classList.add('ok'); t.classList.remove('hidden');
  t.querySelector('button').onclick = () => { t.classList.add('hidden'); undo(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 7000);
}

// ---------- Töne ----------
let actx;
function beep(freq = 660, dur = 0.25, type = 'square') {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.15, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
  } catch {}
}
const sounds = {
  buzz: () => beep(880, 0.35),
  open: () => { beep(523, 0.12, 'triangle'); setTimeout(() => beep(784, 0.18, 'triangle'), 120); },
  timeup: () => { beep(330, 0.5, 'sawtooth'); setTimeout(() => beep(220, 0.7, 'sawtooth'), 250); },
};

// ---------- Effekte (alles synthetisch, keine Sounddateien) ----------
const AC = () => (actx = actx || new (window.AudioContext || window.webkitAudioContext)());
function noiseSrc(dur) {
  const a = AC(), b = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = a.createBufferSource(); n.buffer = b; return n;
}
function tone(freq, start, dur, { type = 'sawtooth', vol = 0.08, cutoff = 2400 } = {}) {
  const a = AC(), o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter();
  o.type = type; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = cutoff;
  const t = a.currentTime + start;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f).connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
}
const sfx = {
  // Trommelwirbel mit Becken am Ende
  drumroll(dur = 1.3) {
    try {
      const a = AC(), t = a.currentTime, n = noiseSrc(dur + 1.2), bp = a.createBiquadFilter(), g = a.createGain();
      bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.8;
      g.gain.setValueAtTime(0.0001, t);
      for (let x = 0; x < dur; x += 0.035) g.gain.setValueAtTime(0.05 + 0.18 * (x / dur) * (Math.random() * 0.4 + 0.8), t + x), g.gain.setValueAtTime(0.02, t + x + 0.017);
      const c = t + dur; g.gain.setValueAtTime(0.4, c); g.gain.exponentialRampToValueAtTime(0.001, c + 1.1); bp.frequency.setValueAtTime(6000, c); bp.Q.setValueAtTime(0.3, c);
      n.connect(bp).connect(g).connect(a.destination); n.start(t); n.stop(c + 1.2);
    } catch {}
  },
  // Tusch (Bläser-Akkord kurz-kurz-lang) – z. B. Daily Double
  tusch() { try { [[0, 0.12], [0.16, 0.12], [0.32, 0.8]].forEach(([st, d]) => [392, 494, 587, 784].forEach((f) => tone(f, st, d, { vol: 0.05 }))); } catch {} },
  // Fanfare + Jubel – Endstand / Sieger
  cheer() {
    try {
      [[523, 0], [659, 0.14], [784, 0.28], [1047, 0.42]].forEach(([f, st]) => tone(f, st, st === 0.42 ? 0.9 : 0.16, { vol: 0.06, type: 'square', cutoff: 3000 }));
      const a = AC(), t = a.currentTime + 0.3, n = noiseSrc(3), bp = a.createBiquadFilter(), g = a.createGain();
      bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 0.6;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.5); g.gain.setValueAtTime(0.12, t + 1.6); g.gain.exponentialRampToValueAtTime(0.001, t + 3);
      n.connect(bp).connect(g).connect(a.destination); n.start(t); n.stop(t + 3);
    } catch {}
  },
  // Easter-Egg-Buzzer: Hupe / Furz, Applaus
  horn() { try { [0, 0.22].forEach((st) => { tone(370, st, 0.18, { type: 'square', vol: 0.09, cutoff: 1600 }); tone(466, st, 0.18, { type: 'square', vol: 0.07, cutoff: 1600 }); }); } catch {} },
  fart() {
    try {
      const a = AC(), t = a.currentTime, o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(), lfo = a.createOscillator(), lg = a.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.7);
      lfo.frequency.value = 23; lg.gain.value = 30; lfo.connect(lg).connect(o.frequency);
      f.type = 'lowpass'; f.frequency.value = 500; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
      o.connect(f).connect(g).connect(a.destination); o.start(t); lfo.start(t); o.stop(t + 0.8); lfo.stop(t + 0.8);
    } catch {}
  },
  // Shop-Buzzer (1.77): Glocke, Quietsch-Ente, Laser, Gong, Kasse
  shbell() { try { [0, 0.18].forEach((st) => { tone(1318, st, 0.9, { type: 'sine', vol: 0.09 }); tone(2637, st, 0.5, { type: 'sine', vol: 0.03 }); }); } catch {} },
  shduck() { try { const a = AC(), t = a.currentTime; [0, 0.2].forEach((d) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.setValueAtTime(900, t + d); o.frequency.exponentialRampToValueAtTime(1500, t + d + 0.08); o.frequency.exponentialRampToValueAtTime(700, t + d + 0.16); g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.08, t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.17); o.connect(g).connect(a.destination); o.start(t + d); o.stop(t + d + 0.18); }); } catch {} },
  shlaser() { try { const a = AC(), t = a.currentTime; [0, 0.16].forEach((d) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(2400, t + d); o.frequency.exponentialRampToValueAtTime(180, t + d + 0.14); g.gain.setValueAtTime(0.07, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.15); o.connect(g).connect(a.destination); o.start(t + d); o.stop(t + d + 0.16); }); } catch {} },
  shgong() { try { [[110, 0.14], [165, 0.06], [220, 0.05], [277, 0.03]].forEach(([f, v]) => tone(f, 0, 2.4, { type: 'sine', vol: v })); } catch {} },
  shdrum() { try { const a = AC(), t = a.currentTime; [[0, 90], [0.14, 140]].forEach(([d, f]) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(f * 2, t + d); o.frequency.exponentialRampToValueAtTime(f, t + d + 0.1); g.gain.setValueAtTime(0.3, t + d); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.25); o.connect(g).connect(a.destination); o.start(t + d); o.stop(t + d + 0.26); }); const n = noiseSrc(0.6), hp = a.createBiquadFilter(), g = a.createGain(); hp.type = 'highpass'; hp.frequency.value = 6000; g.gain.setValueAtTime(0.0001, t + 0.3); g.gain.exponentialRampToValueAtTime(0.15, t + 0.31); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8); n.connect(hp).connect(g).connect(a.destination); n.start(t + 0.3); n.stop(t + 0.85); } catch {} },
  shrooster() { try { const a = AC(), t = a.currentTime; [[0, 0.14, 700, 900], [0.16, 0.12, 900, 1000], [0.3, 0.5, 1000, 600]].forEach(([d, l, f1, f2]) => { const o = a.createOscillator(), g = a.createGain(), lfo = a.createOscillator(), lg = a.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f1, t + d); o.frequency.linearRampToValueAtTime(f2, t + d + l); lfo.frequency.value = 38; lg.gain.value = 40; lfo.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.06, t + d + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + d + l); o.connect(g).connect(a.destination); o.start(t + d); lfo.start(t + d); o.stop(t + d + l + 0.02); lfo.stop(t + d + l + 0.02); }); } catch {} },
  shboing() { try { const a = AC(), t = a.currentTime, o = a.createOscillator(), g = a.createGain(), lfo = a.createOscillator(), lg = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(520, t + 0.5); lfo.frequency.value = 14; lg.gain.value = 60; lfo.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6); o.connect(g).connect(a.destination); o.start(t); lfo.start(t); o.stop(t + 0.62); lfo.stop(t + 0.62); } catch {} },
  shalarm() { try { const a = AC(), t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = 'square'; [0, 0.3].forEach((d) => { o.frequency.setValueAtTime(700, t + d); o.frequency.linearRampToValueAtTime(1300, t + d + 0.28); }); g.gain.setValueAtTime(0.05, t); g.gain.setValueAtTime(0.05, t + 0.55); g.gain.exponentialRampToValueAtTime(0.001, t + 0.62); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.64); } catch {} },
  shcash() { try { tone(1568, 0, 0.12, { type: 'square', vol: 0.05, cutoff: 4000 }); tone(2093, 0.1, 0.5, { type: 'sine', vol: 0.08 }); tone(2637, 0.1, 0.4, { type: 'sine', vol: 0.04 }); } catch {} },
  applause() {
    try { const a = AC(), t = a.currentTime, n = noiseSrc(2.6), bp = a.createBiquadFilter(), g = a.createGain(); bp.type = 'bandpass'; bp.frequency.value = 2200; bp.Q.value = 0.8;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.25); g.gain.setValueAtTime(0.16, t + 1.6); g.gain.exponentialRampToValueAtTime(0.001, t + 2.6);
      n.connect(bp).connect(g).connect(a.destination); n.start(t); n.stop(t + 2.6); } catch {}
  },
  // eigene Siegesmusik (ab Sammler-Rang Meister): kurze Melodien
  tune(k) {
    const N = (n) => 440 * 2 ** ((n - 69) / 12), seq = (notes, step, o = {}) => notes.forEach((n, i) => n && tone(N(n), i * step, step * (o.len || 0.9), { vol: o.vol || 0.06, type: o.type || 'square', cutoff: o.cutoff || 3200 }));
    try {
      if (k === 'fanfare') { seq([67, 72, 76, 79, 0, 76, 79, 84, 84, 84], 0.15); }
      else if (k === 'epic') { seq([48, 55, 60, 0, 58, 60, 63, 67, 67, 67], 0.22, { type: 'sawtooth', cutoff: 1600, vol: 0.07, len: 1.2 }); seq([36, 0, 0, 0, 43, 0, 0, 0, 36, 36], 0.22, { type: 'triangle', vol: 0.12 }); }
      else if (k === 'retro') { seq([72, 76, 79, 84, 79, 84, 88, 0, 91, 91], 0.09, { type: 'square', vol: 0.05 }); }
      else if (k === 'disco') { seq([60, 72, 60, 72, 62, 74, 62, 74, 64, 76, 67, 79], 0.13, { type: 'sawtooth', cutoff: 2200, len: 0.6 }); for (let i = 0; i < 12; i += 2) sfx.drumHit?.(i * 0.13); }
      else if (k === 'drums') { sfx.drumroll(1.4); }
      else if (k === 'kazoo') { seq([67, 67, 69, 67, 72, 71, 0, 67, 67, 69, 67, 74, 72], 0.14, { type: 'sawtooth', cutoff: 1300, vol: 0.08 }); }
      else return sfx.cheer();
    } catch {}
  },
  right() { try { tone(784, 0, 0.12, { type: 'triangle', vol: 0.12 }); tone(1175, 0.11, 0.28, { type: 'triangle', vol: 0.12 }); } catch {} },
  wrong() { try { tone(196, 0, 0.18, { type: 'square', vol: 0.06, cutoff: 900 }); tone(147, 0.17, 0.4, { type: 'square', vol: 0.06, cutoff: 900 }); } catch {} },
};
// ---------- Eigene Sounds (vom Gamemaster hochgeladen) ersetzen die eingebauten ----------
let CUSTOM_SND = {};
fetch('/api/sounds').then((r) => r.json()).then((x) => { CUSTOM_SND = x || {}; }).catch(() => {});
const sndEls = {};
function playCustom(slot) {
  const v = CUSTOM_SND[slot]; if (!v) return false;
  try { const src = `/sound/${slot}?v=${v}`; let a = sndEls[slot]; if (!a || a.dataset.src !== src) { a = sndEls[slot] = new Audio(src); a.dataset.src = src; } a.currentTime = 0; a.play().catch(() => {}); return true; } catch { return false; }
}
for (const k of ['drumroll', 'tusch', 'cheer', 'right', 'wrong']) { const orig = sfx[k]; sfx[k] = (...a) => playCustom(k) || orig(...a); }
for (const k of ['buzz', 'open', 'timeup']) { const orig = sounds[k]; sounds[k] = (...a) => playCustom(k) || orig(...a); }
const playSfx = (k) => { try { (sfx[k] || sounds[k])?.(); } catch {} }; // Soundboard vom Steuerpult
// Welche Effekte passen zum Wechsel von prev → s (Anzeige und Gamemaster)
const SFX_REVEAL = ['mshow', 'sshow', 'lresult', 'tresult', 'dresult', 'finalAnswer', 'nshow'];
function sfxFor(prev, s) {
  if (s?.snd) { if (CUSTOM_SND.think !== s.snd.think && musicTimer) { music(false); music(true); } CUSTOM_SND = s.snd; }
  if (!s || !prev || prev.pin !== s.pin && !s.night) return;
  if (s.state !== prev.state) {
    if (SFX_REVEAL.includes(s.state)) return sfx.drumroll();
    if (s.state === 'wager') return sfx.tusch();
    if ((s.state === 'end' && !s.night) || s.state === 'nfinal') return s.winTune ? sfx.tune(s.winTune) : sfx.cheer();
  }
  // Punkte geändert → richtig/falsch (Spielbrett, 4 Hints, Wer checkt's …) – nicht bei den Auflösungen oben (da läuft schon der Wirbel)
  if (SFX_REVEAL.includes(s.state) || s.state === 'end') return;
  const before = Object.fromEntries((prev.teams || []).map((t) => [t.id, t.score]));
  let up = 0, down = 0;
  for (const t of s.teams || []) { const b = before[t.id]; if (b == null) continue; if (t.score > b) up++; else if (t.score < b) down++; }
  if (up) sfx.right(); else if (down) sfx.wrong();
}

// ---------- Denkmusik (leise Schleife, nur wenn eingeschaltet) ----------
let musicTimer = null;
let musicEl = null;
function music(on) {
  if (on && !musicTimer && CUSTOM_SND.think) { // eigene Denkmusik als Schleife
    musicEl = new Audio(`/sound/think?v=${CUSTOM_SND.think}`); musicEl.loop = true; musicEl.volume = 0.5; musicEl.play().catch(() => {});
    musicTimer = 'el'; return;
  }
  if (!on && musicTimer === 'el') { musicEl?.pause(); musicEl = null; musicTimer = null; return; }
  if (on && !musicTimer) {
    const notes = [392, 494, 587, 494, 392, 494, 587, 659, 523, 659, 784, 659, 523, 440, 494, 587];
    let i = 0;
    musicTimer = setInterval(() => { beep(notes[i++ % notes.length], 0.22, 'triangle'); }, 300);
  } else if (!on && musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}
const musicState = (s) => ['wager', 'finalWager', 'finalQuestion'].includes(s.state) && !s.timerPaused;

// ---------- Timer ----------
// Der Server schickt die Restzeit; lokal wird runtergezählt.
let timerEnd = null, timerTotal = null, timerPaused = null, timerKind = null;
function syncTimer(s) {
  timerEnd = s.timeLeft != null ? Date.now() + s.timeLeft : null;
  timerTotal = s.timerTotal;
  timerPaused = s.timerPaused ? s.timeLeft : null;
  timerKind = s.timerKind;
}
function timerHtml() {
  if (!timerEnd) return '';
  const left = timerPaused != null ? timerPaused : Math.max(0, timerEnd - Date.now());
  const pct = timerTotal ? (left / timerTotal) * 100 : 0;
  return `<div class="timer ${timerKind === 'read' ? 'read' : ''} ${left < 5000 ? 'low' : ''}"><span class="lbl">${timerKind === 'read' ? 'Lesezeit' : timerKind === 'round' ? 'Rundenzeit' : 'Zeit'}</span><div class="track"><div class="bar" style="width:${pct}%"></div></div><span class="num">${(timerPaused != null ? 'Pause · ' : '') + Math.ceil(left / 1000)} s</span></div>`;
}
// Timer als Ring (Kopf aller Spiele) – wird unten mit dem Balken zusammen aktualisiert
const RING_C = 2 * Math.PI * 30;
function ringHtml() {
  if (!timerEnd) return '';
  const left = timerPaused != null ? timerPaused : Math.max(0, timerEnd - Date.now());
  const f = timerTotal ? left / timerTotal : 0;
  return `<div class="tring ${left < 5000 ? 'low' : ''} ${timerKind === 'read' ? 'read' : ''}" data-tring title="${timerKind === 'read' ? 'Lesezeit' : 'Zeit'}"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" class="bg"/><circle cx="36" cy="36" r="30" class="fg" stroke-dasharray="${RING_C.toFixed(1)}" stroke-dashoffset="${(RING_C * (1 - f)).toFixed(1)}"/></svg><b>${timerPaused != null ? 'II' : Math.ceil(left / 1000)}</b></div>`;
}
setInterval(() => {
  document.querySelectorAll('[data-tring]').forEach((el) => {
    if (!timerEnd) return;
    const left = timerPaused != null ? timerPaused : Math.max(0, timerEnd - Date.now());
    el.querySelector('.fg').setAttribute('stroke-dashoffset', (RING_C * (1 - (timerTotal ? left / timerTotal : 0))).toFixed(1));
    el.querySelector('b').textContent = timerPaused != null ? 'II' : Math.ceil(left / 1000);
    el.classList.toggle('low', left < 5000);
  });
  document.querySelectorAll('.timer').forEach((el) => {
    if (!timerEnd) return;
    const left = timerPaused != null ? timerPaused : Math.max(0, timerEnd - Date.now());
    el.querySelector('.bar').style.width = (timerTotal ? (left / timerTotal) * 100 : 0) + '%';
    el.querySelector('.num').textContent = (timerPaused != null ? 'Pause · ' : '') + Math.ceil(left / 1000) + ' s';
    el.classList.toggle('low', left < 5000);
  });
}, 100);

// ---------- Medien: Bild, YouTube, Audio, Video ----------
function mediaHtml(url) {
  if (!url) return '';
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})(?:.*?[?&]t=(\d+))?/);
  if (yt) return `<div class="media"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}${yt[2] ? '?start=' + yt[2] : ''}" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>`;
  if (/\.(mp3|wav|ogg|m4a)(\?|$)/i.test(url)) return `<div class="media"><audio controls src="${esc(url)}"></audio></div>`;
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return `<div class="media"><video controls src="${esc(url)}"></video></div>`;
  return `<div class="media"><img src="${esc(url)}" alt=""></div>`;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const teamById = (s, id) => s.teams.find((t) => t.id === id);
// Team-Avatar: Initialen in Teamfarbe
const initials = (name) => String(name || '?').trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
// ---------- Avatare (Baukasten: Form, Farbe, Augen, Mund, Kopfbedeckung) ----------
const AV_COLORS = ['#ff5a4e', '#ff9f1c', '#ffd23f', '#2ecc71', '#1abc9c', '#00cec9', '#3d8bff', '#6c5ce7', '#b56cff', '#ff5fa2', '#a0522d', '#9aa3b5'];
const AV_PARTS = {
  s: ['Kreis', 'Würfel', 'Geist', 'Tropfen', 'Roboter', 'Katze', 'Alien', 'Bär', 'Monster'],
  e: ['Punkte', 'Große Augen', 'Sonnenbrille', 'Böse', 'Müde', 'Zwinkern', 'Sterne', 'Nerd-Brille', 'Herzaugen', 'Zyklop', 'Hypno', 'Goldbrille', 'Laseraugen', 'Augenklappe', 'Heldenmaske', 'Visier', 'Clownsaugen'],
  m: ['Lächeln', 'Grinsen', 'Staunen', 'Zunge', 'Gerade', 'Vampir', 'Schnurrbart', 'Kussmund', 'Zahnlücke', 'Goldzahn', 'Goldgrinsen', 'Piratengrinsen', 'Heldenlächeln', 'Funkmikro', 'Clownsnase'],
  h: ['Nichts', 'Krone', 'Partyhut', 'Kappe', 'Kopfhörer', 'Hörner', 'Zylinder', 'Heiligenschein', 'Zauberhut', 'Wikingerhelm', 'Blume', 'Wollmütze', 'Cowboyhut', 'Gespenst', 'Goldkrone', 'Lorbeerkranz', 'Diamant-Diadem', 'Weihnachtsmütze', 'Rentiergeweih', 'Elfenmütze', 'Ohrenschützer', 'Piratenhut', 'Kochmütze', 'Bauhelm', 'Stirnband', 'Detektivhut', 'Barett', 'Kopftuch', 'Haartolle', 'Raumhelm', 'Clownsperücke'],
};
// geheime Teile (Easter-Egg-Belohnung, gleiche Liste wie AV_SECRET in server.js): [Teil, Index, Freischaltung]
const AV_SECRET = [['h', 13, 'av-ghost'], ['e', 10, 'av-hypno'], ['m', 9, 'av-gold'], ['h', 14, 'av-gcrown'], ['h', 15, 'av-laurel'], ['h', 16, 'av-diadem'], ['e', 11, 'av-gglass'], ['e', 12, 'av-laser'], ['m', 10, 'av-ggrin'], ['e', 13, 's-set-pirat'], ['m', 11, 's-set-pirat'], ['h', 27, 's-set-pirat'], ['e', 14, 's-set-hero'], ['m', 12, 's-set-hero'], ['h', 28, 's-set-hero'], ['e', 15, 's-set-space'], ['m', 13, 's-set-space'], ['h', 29, 's-set-space'], ['e', 16, 's-set-clown'], ['m', 14, 's-set-clown'], ['h', 30, 's-set-clown']];
// wie man die geheimen Teile bekommt (Avatar-Baukasten zeigt es bei gesperrten Teilen)
const AV_LOCK_HOW = { 'av-ghost': 'Easter Eggs', 'av-hypno': 'Easter Eggs', 'av-gold': 'Easter Eggs', 'av-gcrown': '25 Siege', 'av-laurel': '5 Quiznacht-Siege', 'av-diadem': 'Gold-Set: alle Pokale auf Gold', 'av-gglass': '500 richtige Antworten', 'av-laser': '10 verschiedene Geheimnisse', 'av-ggrin': '50× auf dem Podest', 's-set-pirat': 'Shop: Piraten-Set', 's-set-hero': 'Shop: Superhelden-Set', 's-set-space': 'Shop: Astronauten-Set', 's-set-clown': 'Shop: Clown-Set' };
const SHOP_SETS = { 's-set-pirat': { e: 13, m: 11, h: 27 }, 's-set-hero': { e: 14, m: 12, h: 28 }, 's-set-space': { e: 15, m: 13, h: 29 }, 's-set-clown': { e: 16, m: 14, h: 30 } };
const avFree = (k) => AV_PARTS[k].length - AV_SECRET.filter(([x]) => x === k).length;
const avPick = (k) => { const ok = AV_PARTS[k].map((_, i) => i).filter((i) => !AV_SECRET.some(([x, j]) => x === k && j === i)); return ok[Math.floor(Math.random() * ok.length)]; };
const avRandom = () => ({ s: Math.floor(Math.random() * AV_PARTS.s.length), c: Math.floor(Math.random() * AV_COLORS.length), e: avPick('e'), m: avPick('m'), h: avPick('h') });
// Farbe heller (f > 0) bzw. dunkler (f < 0)
function avShade(hex, f) {
  const n = parseInt(String(hex).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = (x) => Math.round(f >= 0 ? x + (255 - x) * f : x * (1 + f));
  return '#' + [m(r), m(g), m(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
// Avatar im Cartoon-Stil: Farbverlauf, Kontur, Glanzlicht, Bäckchen, Lichtpunkte in den Augen, Schatten am Boden
let AV_N = 0;
// Avatar als eigenes Bild (vom Server für bestimmte Spieler gesetzt, z. B. /img/av/a01.webp); fürs Ergebnisbild vorher als data-URL laden
const AV_IMG_DATA = {};
async function avImgPreload(obj) {
  const urls = [...new Set(JSON.stringify(obj || {}).match(/\/(img\/av\/[\w.-]+|pimg\/[\w.%-]+\?v=\d+)/g) || [])].filter((u) => !AV_IMG_DATA[u]);
  await Promise.all(urls.map(async (u) => { try { const b = await (await fetch(u)).blob(); AV_IMG_DATA[u] = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); }); } catch {} }));
}
// Platzbedarf je Teil (Stützfunktion in 24 Richtungen um 50/50, gemessen) → avFit setzt jeden Avatar mittig und passend in den runden Rahmen. Neue Teile: nachmessen!
const AV_SUP = { s: [[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[36,42,46,48,49,47,43,47,49,49,46,42,37,38,39,37,35,32,28,32,35,37,38,38],[34,44,50,54,54,50,43,50,54,54,51,44,35,33,32,30,30,29,29,29,29,30,31,33],[38,43,45,47,48,48,48,48,48,47,46,43,39,33,28,26,30,34,35,34,30,25,28,33],[42,45,47,49,50,47,42,47,50,50,47,45,43,41,37,36,40,44,45,44,40,36,37,40],[37,41,43,43,44,44,44,45,44,44,44,41,37,38,44,47,47,44,39,44,47,47,44,38],[33,36,39,41,43,45,45,45,44,41,39,36,34,36,44,49,52,51,48,51,52,49,44,36],[39,39,41,43,45,46,46,46,45,44,42,39,40,43,45,44,41,37,31,37,41,44,44,43],[36,46,52,55,55,51,43,51,55,56,52,46,37,36,34,33,30,27,26,27,30,33,33,36]], e: [[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[38,41,41,43,44,45,45,45,44,43,42,41,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,36],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,34,36],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35]], m: [[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35]], h: [[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,30,30,30,31,32,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,36,42,44,44,46,44,44,41,36,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,40,47,50,51,50,47,40,33,35],[42,39,41,43,44,45,45,45,44,43,42,40,38,36,37,39,41,42,42,42,41,45,47,46],[42,45,45,43,44,45,45,45,44,44,46,45,43,41,37,37,38,38,39,38,38,37,36,40],[37,39,41,43,44,45,45,45,44,43,42,40,38,41,49,54,56,54,49,54,56,54,49,41],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,41,48,52,53,51,53,52,48,41,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,42,47,49,50,49,50,49,47,42,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,36,36,43,49,51,51,48,41,35,35],[40,39,41,43,44,45,45,45,44,43,42,40,41,51,58,61,61,56,48,56,61,61,58,51],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,32,31,34,41,45,46,47,46,42],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,36,39,44,48,50,48,44,38,36,35],[40,39,41,43,44,45,45,45,44,43,42,40,41,45,47,45,41,44,45,44,41,45,46,45],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,41,47,50,51,50,47,41,33,35],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,44,49,51,50,51,50,51,49,44,36],[39,39,41,43,44,45,45,45,44,43,42,40,39,42,44,45,44,43,42,43,44,44,43,42],[37,39,41,43,44,45,45,45,44,43,42,40,38,36,34,36,43,47,49,47,43,36,33,35],[38,39,41,43,44,45,45,45,44,43,42,40,38,36,38,41,44,46,47,48,47,46,45,42],[46,39,41,43,44,45,45,45,44,43,42,40,47,55,60,64,64,59,51,59,64,64,60,55],[44,39,41,43,44,45,45,45,44,43,42,40,38,36,35,35,36,39,46,54,59,61,59,53],[46,47,44,43,44,45,45,45,44,43,45,47,47,44,40,40,40,39,40,39,39,39,39,44],[38,39,41,43,44,45,45,45,44,43,42,40,39,43,44,45,45,45,45,45,45,45,44,42],[37,39,41,43,44,45,45,45,44,43,42,40,38,38,46,51,53,53,51,53,52,50,45,38],[37,39,41,43,44,45,45,45,44,43,42,40,38,38,40,41,43,44,44,44,43,41,39,38],[45,41,41,43,44,45,45,45,44,43,42,40,38,36,37,37,34,30,30,30,37,43,47,47],[38,39,41,43,44,45,45,45,44,43,42,40,39,42,43,42,41,42,43,42,41,41,43,42],[37,39,41,43,44,45,45,45,44,43,42,40,38,37,41,43,44,46,48,47,45,45,42,38],[41,41,41,43,44,45,45,45,44,43,42,40,38,36,40,43,45,46,46,45,44,42,41,40],[38,39,41,43,44,45,45,45,44,43,42,40,38,36,39,42,47,51,51,54,54,51,48,43],[43,44,41,43,44,45,45,45,44,43,42,44,44,43,40,35,39,46,51,52,51,46,39,43],[45,44,42,43,44,45,45,45,44,43,43,45,46,46,44,42,44,48,50,48,44,41,44,46]] };
function avFit(av) {
  const P = ['s', 'e', 'm', 'h'].map((k) => AV_SUP[k][av[k]] || AV_SUP[k][0]), N = 24;
  const h = P[0].map((_, i) => Math.max(...P.map((q) => q[i])));
  let best = [0, 0, 99];
  for (let cx = -6; cx <= 6; cx += 1) for (let cy = -12; cy <= 12; cy += 1) {
    let r = 0; for (let i = 0; i < N; i++) { const a = i * Math.PI * 2 / N, v = h[i] - cx * Math.cos(a) - cy * Math.sin(a); if (v > r) r = v; }
    r /= Math.cos(Math.PI / N);
    if (r < best[2]) best = [cx, cy, r];
  }
  const k = Math.min(1.06, 41 / best[2]);
  return `translate(50 50) scale(${k.toFixed(3)}) translate(${(-50 - best[0]).toFixed(1)} ${(-50 - best[1]).toFixed(1)})`;
}
function avatarSvg(av) {
  if (av?.img && /^\/(img\/av\/[\w.-]+|pimg\/[\w.%-]+\?v=\d+)$/.test(av.img)) return `<svg viewBox="0 0 100 100" class="av-svg av-img" aria-hidden="true"><image href="${AV_IMG_DATA[av.img] || esc(av.img)}" x="2" y="2" width="96" height="96" preserveAspectRatio="xMidYMid meet"/></svg>`;
  const D = '#1b1530', c = AV_COLORS[av.c] || AV_COLORS[0], id = 'qa' + (++AV_N).toString(36);
  const hi = avShade(c, 0.35), lo = avShade(c, -0.28);
  const st = `stroke="${D}" stroke-width="3.2" stroke-linejoin="round"`;
  const shapes = [
    `<circle cx="50" cy="58" r="35"/>`,
    `<rect x="16" y="25" width="68" height="66" rx="17"/>`,
    `<path d="M18 91V56a32 32 0 0 1 64 0v35l-10.7-7.5-10.7 7.5-10.6-7.5-10.7 7.5-10.6-7.5z"/>`,
    `<path d="M50 18C76 42 86 58 86 68a36 28 0 0 1-72 0c0-10 10-26 36-50z"/>`,
    `<rect x="18" y="30" width="64" height="60" rx="9"/>`,
    `<path d="M20 42L23 14L41 30Q50 27 59 30L77 14L80 42Q88 58 82 74Q72 92 50 92Q28 92 18 74Q12 58 20 42Z"/>`,
    `<ellipse cx="50" cy="60" rx="31" ry="33"/>`,
    `<circle cx="24" cy="33" r="11"/><circle cx="76" cy="33" r="11"/><circle cx="50" cy="60" r="34"/>`,
    `<path d="M16 91V48L24 33L32 43L41 27L50 41L59 27L68 43L76 33L84 48V91Z"/>`,
  ];
  const shape = shapes[av.s] || shapes[0];
  const back = [ // hinter dem Körper
    '', '', '', '',
    `<line x1="50" y1="30" x2="50" y2="15" stroke="${D}" stroke-width="3.2"/><circle cx="50" cy="13" r="5.5" fill="#ffd23f" ${st}/><rect x="10" y="50" width="8" height="18" rx="3" fill="${lo}" ${st}/><rect x="82" y="50" width="8" height="18" rx="3" fill="${lo}" ${st}/>`,
    '',
    `<path d="M40 31L31 11M60 31L69 11" stroke="${D}" stroke-width="3.2" stroke-linecap="round"/><circle cx="31" cy="10" r="5" fill="#7dff9a" ${st}/><circle cx="69" cy="10" r="5" fill="#7dff9a" ${st}/>`,
    '', '',
  ][av.s] || '';
  const front = [ // auf dem Körper (Ohren innen, Schnauze, Schnurrhaare)
    '', '', '', '', '',
    `<path d="M27 22l2 14 9-6zM73 22l-2 14-9-6z" fill="#ff9ec4" opacity=".8"/>`,
    '',
    `<circle cx="24" cy="33" r="5" fill="#ff9ec4" opacity=".7"/><circle cx="76" cy="33" r="5" fill="#ff9ec4" opacity=".7"/><ellipse cx="50" cy="73" rx="15" ry="11" fill="#fff" opacity=".35"/><ellipse cx="50" cy="66" rx="4.5" ry="3.2" fill="${D}"/>`,
    '',
  ][av.s] || '';
  const whiskers = av.s === 5 ? `<path d="M16 66l14 2M16 74l14-2M84 66l-14 2M84 74l-14-2" stroke="${D}" stroke-width="2.2" stroke-linecap="round"/>` : '';
  const body = `<g fill="url(#${id}g)" ${st}>${shape}</g>`;
  const light = `<g clip-path="url(#${id}c)"><ellipse cx="50" cy="108" rx="50" ry="24" fill="#000" opacity=".14"/><g fill="none" stroke="${hi}" stroke-width="3.5" opacity=".55">${shape}</g><g transform="translate(2.5 2.5)" fill="none" stroke="${lo}" stroke-width="5" opacity=".0"></g><ellipse cx="35" cy="37" rx="15" ry="8" fill="#fff" opacity=".28" transform="rotate(-24 35 37)"/><ellipse cx="29" cy="44" rx="3.2" ry="2.2" fill="#fff" opacity=".55" transform="rotate(-30 29 44)"/></g>`;
  const cheeks = [2, 9].includes(av.e) ? '' : `<ellipse cx="28" cy="67" rx="6.5" ry="4" fill="#ff6f9f" opacity=".38"/><ellipse cx="72" cy="67" rx="6.5" ry="4" fill="#ff6f9f" opacity=".38"/>`;
  const sp = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  const heart = (x, y) => `<path d="M${x} ${y + 6}c-7-5-9-8-9-11a4.5 4.5 0 0 1 9-1.5a4.5 4.5 0 0 1 9 1.5c0 3-2 6-9 11z" fill="#ff3d6e" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`;
  const eyes = [
    `<ellipse cx="38" cy="54" rx="5.6" ry="6.6" fill="${D}"/><ellipse cx="62" cy="54" rx="5.6" ry="6.6" fill="${D}"/>${sp(36.2, 51.6, 2.1)}${sp(60.2, 51.6, 2.1)}${sp(39.6, 57, .9)}${sp(63.6, 57, .9)}`,
    `<circle cx="37" cy="53" r="10.5" fill="#fff" stroke="${D}" stroke-width="2.4"/><circle cx="63" cy="53" r="10.5" fill="#fff" stroke="${D}" stroke-width="2.4"/><circle cx="39" cy="55" r="5" fill="${D}"/><circle cx="65" cy="55" r="5" fill="${D}"/>${sp(37.5, 53, 1.7)}${sp(63.5, 53, 1.7)}`,
    `<rect x="23" y="46" width="23" height="14" rx="5" fill="${D}"/><rect x="54" y="46" width="23" height="14" rx="5" fill="${D}"/><path d="M46 51h8" stroke="${D}" stroke-width="3.2"/><path d="M27 49l7 0M58 49l7 0" stroke="#fff" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>`,
    `<circle cx="38" cy="56" r="5.5" fill="${D}"/><circle cx="62" cy="56" r="5.5" fill="${D}"/>${sp(36.5, 54.5, 1.6)}${sp(60.5, 54.5, 1.6)}<path d="M28 43l15 6M72 43l-15 6" stroke="${D}" stroke-width="4.2" stroke-linecap="round"/>`,
    `<path d="M30 55q8 6 15 0M55 55q8 6 15 0" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`,
    `<circle cx="38" cy="54" r="5.5" fill="${D}"/>${sp(36.5, 52)}<path d="M55 55q7-7 15 0" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`,
    `<path d="M38 44l2.8 5.6 6.2.9-4.5 4.4 1 6.1-5.5-2.9-5.5 2.9 1-6.1-4.5-4.4 6.2-.9zM62 44l2.8 5.6 6.2.9-4.5 4.4 1 6.1-5.5-2.9-5.5 2.9 1-6.1-4.5-4.4 6.2-.9z" fill="#ffd23f" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`,
    `<circle cx="37" cy="54" r="11" fill="#fff" fill-opacity=".35" stroke="${D}" stroke-width="3.2"/><circle cx="63" cy="54" r="11" fill="#fff" fill-opacity=".35" stroke="${D}" stroke-width="3.2"/><path d="M48 53q2-3 4 0" stroke="${D}" stroke-width="3" fill="none"/><circle cx="38" cy="55" r="4" fill="${D}"/><circle cx="62" cy="55" r="4" fill="${D}"/>${sp(36.8, 53.6, 1.4)}${sp(60.8, 53.6, 1.4)}`,
    `${heart(38, 50)}${heart(62, 50)}`,
    `<circle cx="50" cy="52" r="14" fill="#fff" stroke="${D}" stroke-width="2.8"/><circle cx="51" cy="54" r="6.5" fill="${D}"/>${sp(49, 51.5, 2.2)}<path d="M36 36q14-8 28 0" stroke="${D}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    `<g fill="#fff" stroke="${D}" stroke-width="2.4"><circle cx="37" cy="54" r="10.5"/><circle cx="63" cy="54" r="10.5"/></g><g fill="none" stroke="#a23be0" stroke-width="2.2" stroke-linecap="round"><path d="M37 54m0-1.5a1.5 1.5 0 1 1-1.5 1.5a3.5 3.5 0 1 1 3.5 3.5a5.5 5.5 0 1 1 -5.5-5.5a7.5 7.5 0 1 1 7.5 7.5"/><path d="M63 54m0-1.5a1.5 1.5 0 1 1-1.5 1.5a3.5 3.5 0 1 1 3.5 3.5a5.5 5.5 0 1 1 -5.5-5.5a7.5 7.5 0 1 1 7.5 7.5"/></g>`,
    `<g fill="${D}"><circle cx="37" cy="55" r="3.8"/><circle cx="63" cy="55" r="3.8"/></g>${sp(35.8, 53.6, 1.3)}${sp(61.8, 53.6, 1.3)}<g fill="none" stroke="${D}" stroke-width="6.4"><circle cx="37" cy="54" r="10.5"/><circle cx="63" cy="54" r="10.5"/><path d="M47.5 52q2.5-3 5 0M26.5 52l-8-3M73.5 52l8-3"/></g><g fill="none" stroke="url(#${id}au)" stroke-width="3.2"><circle cx="37" cy="54" r="10.5"/><circle cx="63" cy="54" r="10.5"/><path d="M47.5 52q2.5-3 5 0M26.5 52l-8-3M73.5 52l8-3"/></g>`,
    `<path d="M33 58L15 66M67 58l18 8" stroke="#ff2a2a" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M33 58L15 66M67 58l18 8" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><circle cx="38" cy="55" r="6.5" fill="#ff2a2a" stroke="${D}" stroke-width="2.6"/><circle cx="62" cy="55" r="6.5" fill="#ff2a2a" stroke="${D}" stroke-width="2.6"/><circle cx="38" cy="55" r="2.6" fill="#fff"/><circle cx="62" cy="55" r="2.6" fill="#fff"/>`,
    `<defs><radialGradient id="${id}pe" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5a4636"/><stop offset="1" stop-color="#1e140c"/></radialGradient></defs><path d="M17 45Q34 39 50 42T84 49" stroke="${D}" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M17 45Q34 39 50 42T84 49" stroke="#6b4a2e" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M26 47q11-5 23 0q2 12-11 15q-14-1-12-15z" fill="url(#${id}pe)" stroke="${D}" stroke-width="2.6" stroke-linejoin="round"/><path d="M29 49.5q9-3.6 17 0" stroke="#c9a27a" stroke-width="1.2" stroke-dasharray="2 2" fill="none"/><circle cx="62" cy="53" r="10" fill="#fff" stroke="${D}" stroke-width="2.4"/><circle cx="63.5" cy="54.5" r="5.2" fill="${D}"/>${sp(61.8, 52.4, 1.8)}<path d="M53 41.5q9-4 18 1" stroke="${D}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    `<defs><linearGradient id="${id}hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a5a"/><stop offset="1" stop-color="#b3121f"/></linearGradient></defs><path d="M16 46q4-8 20-7q9 1 14 6q5-5 14-6q16-1 20 7q-1 13-16 14q-10 0-18-6q-8 6-18 6q-15-1-16-14z" fill="url(#${id}hm)" stroke="${D}" stroke-width="2.6" stroke-linejoin="round"/><path d="M22 45q8-4 18-2M60 43q10-2 18 2" stroke="#fff" stroke-width="1.8" opacity=".45" fill="none" stroke-linecap="round"/><path d="M28 51q4-5 10-4q5 1 6 5q-4 4-9 4q-6-1-7-5zM72 51q-4-5-10-4q-5 1-6 5q4 4 9 4q6-1 7-5z" fill="#fff" stroke="${D}" stroke-width="1.8"/><circle cx="37" cy="51.5" r="2.7" fill="${D}"/><circle cx="63" cy="51.5" r="2.7" fill="${D}"/>`,
    `<defs><linearGradient id="${id}vi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ff3ff"/><stop offset=".5" stop-color="#2bb8ff"/><stop offset="1" stop-color="#6b3bff"/></linearGradient></defs><rect x="19" y="43" width="62" height="21" rx="10.5" fill="#d7dbe6" stroke="${D}" stroke-width="2.6"/><rect x="22.5" y="46" width="55" height="15" rx="7.5" fill="url(#${id}vi)" opacity=".92"/><circle cx="38" cy="53.5" r="3.6" fill="${D}" opacity=".75"/><circle cx="62" cy="53.5" r="3.6" fill="${D}" opacity=".75"/><path d="M27 49.5h14M47 49.5h3" stroke="#fff" stroke-width="2.2" opacity=".85" stroke-linecap="round"/><path d="M60 58l10-8" stroke="#fff" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>`,
    `<path d="M37 40l9 14-9 14-9-14zM63 40l9 14-9 14-9-14z" fill="#fff" stroke="${D}" stroke-width="2"/><path d="M37 33l2 5M30 36l3 4M44 36l-3 4M63 33l-2 5M56 36l3 4M70 36l-3 4" stroke="${D}" stroke-width="2" stroke-linecap="round"/><circle cx="37" cy="54" r="4.4" fill="${D}"/><circle cx="63" cy="54" r="4.4" fill="${D}"/>${sp(35.8, 52.6, 1.5)}${sp(61.8, 52.6, 1.5)}<path d="M37 63q-1.6 4 0 6q1.6-2 0-6zM63 63q-1.6 4 0 6q1.6-2 0-6z" fill="#3d8bff"/>`,
  ][av.e] || '';
  const mouth = [
    `<path d="M39 69.5q11 11.5 22 0" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M37.5 68.2l2.4 1.8M62.5 68.2l-2.4 1.8" stroke="${D}" stroke-width="2.4" stroke-linecap="round"/>`,
    `<path d="M35 68h30q0 15-15 15t-15-15z" fill="#4a1a28" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/><path d="M37 68.6h26v3.6q-13 2.2-26 0z" fill="#fff"/><path d="M41.5 80q8.5-6.5 17 0q-8.5 3.6-17 0z" fill="#ff6b8a"/>`,
    `<ellipse cx="50" cy="74" rx="6.5" ry="7.5" fill="${D}"/><ellipse cx="50" cy="77" rx="4" ry="3" fill="#ff6b8a"/>`,
    `<path d="M40 70q10 8 20 0" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M45 73q5 13 10 0z" fill="#ff6b8a" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`,
    `<path d="M42 73h16" stroke="${D}" stroke-width="4.2" stroke-linecap="round"/>`,
    `<path d="M39 70q11 9 22 0" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M43 72l3 7 3-6zM51 73l3 6 3-7z" fill="#fff" stroke="${D}" stroke-width="1.4" stroke-linejoin="round"/>`,
    `<path d="M50 67q-9-6-19 1q8 6 19 0q11 6 19 0q-10-7-19-1z" fill="#3a2a1f" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M44 77q6 4 12 0" stroke="${D}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    `<path d="M43 73q3-6 7-2q4-4 7 2q-3 6-7 5q-4 1-7-5z" fill="#ff3d78" stroke="${D}" stroke-width="2.2" stroke-linejoin="round"/>`,
    `<path d="M35 68h30q0 15-15 15t-15-15z" fill="${D}" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M38.5 69h9v5h-9zM52.5 69h9v5h-9z" fill="#fff"/>`,
    `<path d="M35 68h30q0 15-15 15t-15-15z" fill="${D}" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M39 69h22v4H39z" fill="#fff"/><path d="M52 69h6v6.5h-6z" fill="#ffd23f" stroke="#9a6206" stroke-width="1"/><path d="M53 70h1.6v3" stroke="#fff" stroke-width="1" opacity=".8"/><path d="M42 77q8 6 16 0" fill="#ff6b8a"/>`,
    `<path d="M33 67h34q0 15-17 15t-17-15z" fill="#5a1f2b" stroke="${D}" stroke-width="2.2" stroke-linejoin="round"/><path d="M41 80q9-6 18 0q-9 3.5-18 0z" fill="#ff6b8a"/><path d="M35 68h30v5.2q-15 2.6-30 0z" fill="url(#${id}au)"/><path d="M42.5 68.2v6.1M50 68.2v6.6M57.5 68.2v6.1" stroke="#c48a00" stroke-width=".9"/><path d="M37.2 69.4h2.6M44.6 69.4h2.6M52 69.4h2.6M59.4 69.4h2.6" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".85"/><path d="M67.5 63.5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" fill="#fff6c2"/>`,
    `<path d="M35 70q15 12 30-1" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M38 71.5q12 7 24-1.2l-1.4 3.4q-11 5.6-21 0z" fill="#fff" stroke="${D}" stroke-width="1.4" stroke-linejoin="round"/><path d="M53 72.4h5v4.6q-2.5 1-5 0z" fill="#ffd23f" stroke="#9a6206" stroke-width="1"/><path d="M68 65l-5 9" stroke="#c97a7a" stroke-width="1.6" opacity=".8" stroke-linecap="round"/><g fill="${D}" opacity=".35"><circle cx="33" cy="77" r=".9"/><circle cx="37" cy="81" r=".9"/><circle cx="42" cy="83.5" r=".9"/><circle cx="48" cy="85" r=".9"/><circle cx="54" cy="85" r=".9"/><circle cx="60" cy="83" r=".9"/><circle cx="65" cy="80" r=".9"/><circle cx="40" cy="78.5" r=".9"/><circle cx="51" cy="81.5" r=".9"/><circle cx="58" cy="79.5" r=".9"/></g>`,
    `<path d="M37 72q13 8 26-3" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M40 73q11 5 21-2l-.6 2.6q-10 5-19.4.6z" fill="#fff" stroke="${D}" stroke-width="1.2"/><path d="M62 66.8l3 3.6" stroke="${D}" stroke-width="2.6" stroke-linecap="round"/><path d="M45 84q5 2.6 10 0" stroke="${D}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M50 84.6v2" stroke="${D}" stroke-width="1.8" stroke-linecap="round"/>`,
    `<path d="M41 71q9 7 18 0" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M80 52q4 18-15 21" stroke="${D}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M80 52q4 18-15 21" stroke="#8a90a6" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="57" y="69" width="10" height="7.4" rx="3.7" fill="#2a2440" stroke="${D}" stroke-width="1.6"/><path d="M59 71.4h6M59 73.8h6" stroke="#8a90a6" stroke-width="1"/><circle cx="66" cy="70" r="1.4" fill="#ff3d3d"/>`,
    `<path d="M29 66q21 4 42 0q2 16-21 18q-23-2-21-18z" fill="#fff" opacity=".92"/><path d="M33 70q17 16 34 0q-17 6-34 0z" fill="#e0332a" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 72q12 5 24 0" stroke="#fff" stroke-width="1.6" opacity=".5" fill="none"/><defs><radialGradient id="${id}cn" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff8a8a"/><stop offset="1" stop-color="#c40010"/></radialGradient></defs><circle cx="50" cy="64" r="7.4" fill="url(#${id}cn)" stroke="${D}" stroke-width="2.2"/><ellipse cx="47.6" cy="61.4" rx="2.4" ry="1.6" fill="#fff" opacity=".8"/>`,
  ][av.m] || '';
  const hat = [
    '',
    `<path d="M29 29l5-18 11 9 5-13 5 13 11-9 5 18z" fill="url(#${id}au)" ${st}/><circle cx="50" cy="22" r="3" fill="#ff5a4e" stroke="${D}" stroke-width="1.6"/><circle cx="36" cy="25" r="2" fill="#3d8bff"/><circle cx="64" cy="25" r="2" fill="#3d8bff"/>`,
    `<path d="M36 29L50 2l14 27z" fill="#ff5fa2" ${st}/><path d="M42 20h16M45 12h10" stroke="#ffd23f" stroke-width="3.4" stroke-linecap="round"/><circle cx="50" cy="3" r="4.5" fill="#ffd23f" stroke="${D}" stroke-width="2"/>`,
    `<path d="M24 31a26 20 0 0 1 52 0z" fill="#3d8bff" ${st}/><path d="M34 18q8-6 16-4" stroke="#fff" stroke-width="3" opacity=".45" fill="none" stroke-linecap="round"/><path d="M70 29h19q2 6-5 7H70z" fill="#2a63c9" ${st}/>`,
    `<path d="M20 58V46a30 30 0 0 1 60 0v12" stroke="${D}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M20 58V46a30 30 0 0 1 60 0v12" stroke="#4a4466" stroke-width="3" fill="none"/><rect x="10" y="47" width="14" height="24" rx="6" fill="#ff5a4e" ${st}/><rect x="76" y="47" width="14" height="24" rx="6" fill="#ff5a4e" ${st}/>`,
    `<path d="M30 33q-13-12-7-29q7 14 17 21zM70 33q13-12 7-29q-7 14-17 21z" fill="#f4efe6" ${st}/>`,
    `<rect x="32" y="2" width="36" height="25" rx="3" fill="#2a2440" ${st}/><rect x="23" y="25" width="54" height="7" rx="3.5" fill="#2a2440" ${st}/><rect x="33.5" y="18" width="33" height="5" fill="#ff5a4e"/><path d="M37 6v10" stroke="#fff" stroke-width="2.4" opacity=".3" stroke-linecap="round"/>`,
    `<ellipse cx="50" cy="12" rx="21" ry="6.5" fill="none" stroke="${D}" stroke-width="7"/><ellipse cx="50" cy="12" rx="21" ry="6.5" fill="none" stroke="#ffe27a" stroke-width="3.6"/>`,
    `<path d="M31 31L55 0L69 31z" fill="#6c5ce7" ${st}/><ellipse cx="50" cy="31" rx="27" ry="5.5" fill="#5546c9" ${st}/><path d="M52 12l1.5 3 3.2.4-2.4 2.2.6 3.2-2.9-1.6-2.9 1.6.6-3.2-2.4-2.2 3.2-.4z" fill="#ffd23f"/><circle cx="60" cy="22" r="1.8" fill="#ffd23f"/>`,
    `<path d="M27 21q-14-2-15-16q9 8 18 7zM73 21q14-2 15-16q-9 8-18 7z" fill="#f4efe6" ${st}/><path d="M25 33a25 22 0 0 1 50 0z" fill="#aeb6c6" ${st}/><path d="M25 33h50" stroke="#8a6a3a" stroke-width="6"/><path d="M25 33h50" stroke="${D}" stroke-width="1.5"/><circle cx="50" cy="20" r="3" fill="#ffd23f" stroke="${D}" stroke-width="1.6"/>`,
    `<g transform="translate(70 26)"><circle cx="0" cy="-8" r="6" fill="#ff5fa2" ${st}/><circle cx="8" cy="-2" r="6" fill="#ff5fa2" ${st}/><circle cx="5" cy="7" r="6" fill="#ff5fa2" ${st}/><circle cx="-5" cy="7" r="6" fill="#ff5fa2" ${st}/><circle cx="-8" cy="-2" r="6" fill="#ff5fa2" ${st}/><circle cx="0" cy="0" r="4.5" fill="#ffd23f" stroke="${D}" stroke-width="2"/></g>`,
    `<path d="M23 36a27 25 0 0 1 54 0z" fill="#ff5a4e" ${st}/><rect x="21" y="30" width="58" height="10" rx="5" fill="#ff8a7e" ${st}/><path d="M30 31v8M38 31v8M46 31v8M54 31v8M62 31v8M70 31v8" stroke="#d43d33" stroke-width="2"/><circle cx="50" cy="10" r="7" fill="#fff" ${st}/>`,
    `<path d="M35 30q0-22 15-22t15 22z" fill="#a0522d" ${st}/><path d="M35 25q15 5 30 0" stroke="#3a2a1f" stroke-width="4"/><path d="M12 28q38 12 76 0q-3 9-38 10q-35-1-38-10z" fill="#8b4513" ${st}/>`,
    `<g transform="translate(50 15)"><path d="M-13 15V-1a13 13 0 0 1 26 0v16l-4.3-3-4.3 3-4.4-3-4.3 3-4.4-3z" fill="#f4f4ff" ${st}/><circle cx="-4.5" cy="0" r="2.4" fill="${D}"/><circle cx="4.5" cy="0" r="2.4" fill="${D}"/><ellipse cx="0" cy="6" rx="2.6" ry="3.2" fill="${D}"/></g>`,
    `<path d="M25 31l3-23 12 11 10-17 10 17 12-11 3 23z" fill="url(#${id}au)" ${st}/><rect x="24" y="27" width="52" height="7" rx="2.5" fill="url(#${id}au)" ${st}/><path d="M50 13l4 5-4 5-4-5z" fill="#4dd2ff" stroke="${D}" stroke-width="1.4"/><circle cx="35" cy="22" r="2.5" fill="#ff4d6d" stroke="${D}" stroke-width="1.2"/><circle cx="65" cy="22" r="2.5" fill="#7dff9a" stroke="${D}" stroke-width="1.2"/><circle cx="28" cy="8" r="2.4" fill="#fff6c2" stroke="${D}" stroke-width="1.2"/><circle cx="50" cy="2.5" r="2.4" fill="#fff6c2" stroke="${D}" stroke-width="1.2"/><circle cx="72" cy="8" r="2.4" fill="#fff6c2" stroke="${D}" stroke-width="1.2"/><path d="M31 30h38" stroke="#fff6c2" stroke-width="1.4" opacity=".8"/>`,
    `<g stroke="${D}" stroke-width="1.3" stroke-linejoin="round"><path d="M21 47Q18 20 45 15" fill="none" stroke-width="3"/><path d="M21 47Q18 20 45 15" fill="none" stroke="#c98f00" stroke-width="1.4"/><g fill="url(#${id}au)"><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(20.7 43.8) rotate(-131) scale(1.12)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(20.7 43.8) rotate(-55) scale(1.12)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(21.1 36.6) rotate(-120) scale(1.06)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(21.1 36.6) rotate(-44) scale(1.06)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(22.7 30.4) rotate(-106) scale(0.99)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(22.7 30.4) rotate(-30) scale(0.99)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(25.7 25.2) rotate(-90) scale(0.92)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(25.7 25.2) rotate(-14) scale(0.92)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(30.1 20.9) rotate(-75) scale(0.85)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(30.1 20.9) rotate(1) scale(0.85)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(35.8 17.7) rotate(-61) scale(0.79)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(35.8 17.7) rotate(15) scale(0.79)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(42.9 15.4) rotate(-51) scale(0.72)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(42.9 15.4) rotate(25) scale(0.72)"/></g><g transform="translate(100 0) scale(-1 1)"><path d="M21 47Q18 20 45 15" fill="none" stroke-width="3"/><path d="M21 47Q18 20 45 15" fill="none" stroke="#c98f00" stroke-width="1.4"/><g fill="url(#${id}au)"><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(20.7 43.8) rotate(-131) scale(1.12)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(20.7 43.8) rotate(-55) scale(1.12)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(21.1 36.6) rotate(-120) scale(1.06)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(21.1 36.6) rotate(-44) scale(1.06)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(22.7 30.4) rotate(-106) scale(0.99)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(22.7 30.4) rotate(-30) scale(0.99)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(25.7 25.2) rotate(-90) scale(0.92)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(25.7 25.2) rotate(-14) scale(0.92)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(30.1 20.9) rotate(-75) scale(0.85)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(30.1 20.9) rotate(1) scale(0.85)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(35.8 17.7) rotate(-61) scale(0.79)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(35.8 17.7) rotate(15) scale(0.79)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(42.9 15.4) rotate(-51) scale(0.72)"/><path d="M0 0C2.5-3.2 8-3.4 11 0C8 3.4 2.5 3.2 0 0z" transform="translate(42.9 15.4) rotate(25) scale(0.72)"/></g></g></g><circle cx="50" cy="15" r="2.6" fill="#3fbf5f" stroke="${D}" stroke-width="1.2"/>`,
    `<path d="M25 34L28 26.5L34 25.5L36.5 17L42 23.5L50 5L58 23.5L63.5 17L66 25.5L72 26.5L75 34Q50 24 25 34z" fill="url(#${id}au)" stroke="${D}" stroke-width="1.8" stroke-linejoin="round"/><path d="M28 31.5Q50 23 72 31.5" fill="none" stroke="#fff6c2" stroke-width="1.3" opacity=".75"/><path d="M50 12l4.2 6-4.2 6-4.2-6z" fill="#bff3ff" stroke="${D}" stroke-width="1.3"/><path d="M48.6 15l-1 2.4" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><circle cx="37" cy="25" r="2.2" fill="#ff4d8d" stroke="${D}" stroke-width="1.1"/><circle cx="63" cy="25" r="2.2" fill="#ff4d8d" stroke="${D}" stroke-width="1.1"/><circle cx="50" cy="5" r="2" fill="#fff6c2" stroke="${D}" stroke-width="1.1"/><circle cx="36.5" cy="16.5" r="1.5" fill="#fff6c2" stroke="${D}" stroke-width="1"/><circle cx="63.5" cy="16.5" r="1.5" fill="#fff6c2" stroke="${D}" stroke-width="1"/>`,
    `<path d="M24 33Q26 9 48 6Q66 4 77 15Q82 21 80 28L74 26Q72 18 64 16Q70 24 72 33z" fill="#e8283c" ${st}/><path d="M33 14q8-7 18-7" stroke="#fff" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/><rect x="20" y="27" width="56" height="11" rx="5.5" fill="#fff" ${st}/><path d="M26 32h44" stroke="#dfe6f0" stroke-width="2" stroke-dasharray="2 3" stroke-linecap="round"/><circle cx="79" cy="29" r="6.5" fill="#fff" ${st}/>`,
    `<g fill="#a0683a" ${st}><path d="M34 31Q29 20 24 11Q20 4 12 1Q19 8 20 13Q12 10 6 11Q15 15 21 19Q25 25 27 33z"/><path d="M66 31Q71 20 76 11Q80 4 88 1Q81 8 80 13Q88 10 94 11Q85 15 79 19Q75 25 73 33z"/></g><path d="M22 14q3 3 4 7M78 14q-3 3-4 7" stroke="#c98a55" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    `<path d="M27 33Q35 18 52 12Q70 5 86 10Q74 13 68 22Q65 28 73 33z" fill="#2fae5b" ${st}/><path d="M24 30h52l-3 7H27z" fill="#e8283c" ${st}/><path d="M28 33.5h44" stroke="#ffd23f" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="87" cy="11" r="4.5" fill="#ffd23f" ${st}/><path d="M85 12.5h4" stroke="${D}" stroke-width="1.2"/>`,
    `<path d="M18 52Q16 18 50 15Q84 18 82 52" stroke="${D}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 52Q16 18 50 15Q84 18 82 52" stroke="#8a90a8" stroke-width="3.4" fill="none"/><circle cx="16" cy="55" r="10" fill="#ff7eb6" ${st}/><circle cx="84" cy="55" r="10" fill="#ff7eb6" ${st}/><circle cx="13" cy="52" r="3" fill="#fff" opacity=".5"/><circle cx="81" cy="52" r="3" fill="#fff" opacity=".5"/>`,
    `<path d="M14 30Q22 10 50 8Q78 10 86 30Q68 24 50 26Q32 24 14 30z" fill="#2a2440" ${st}/><path d="M16 29Q50 18 84 29" stroke="#ffd23f" stroke-width="2.2" fill="none"/><g transform="translate(50 17)"><circle cx="0" cy="-1.5" r="4" fill="#f4f4ff" stroke="${D}" stroke-width="1.2"/><path d="M-6 4l12 0M-5 1.5l10 5M5 1.5l-10 5" stroke="#f4f4ff" stroke-width="1.8" stroke-linecap="round"/><circle cx="-1.4" cy="-2" r=".9" fill="${D}"/><circle cx="1.4" cy="-2" r=".9" fill="${D}"/></g>`,
    `<path d="M32 32V20Q24 19 24 11Q25 3 34 4Q38 -2 46 1Q50 -3 56 1Q64 -2 67 5Q76 4 76 12Q76 19 68 20V32z" fill="#fbfbff" ${st}/><rect x="31" y="26" width="38" height="9" rx="2" fill="#eef0f8" ${st}/><path d="M42 10v12M50 7v15M58 10v12" stroke="#c9cde0" stroke-width="1.6" stroke-linecap="round"/>`,
    `<path d="M24 32Q24 9 50 9Q76 9 76 32z" fill="#ffc21a" ${st}/><rect x="18" y="29" width="64" height="7" rx="3.5" fill="#f0a800" ${st}/><path d="M50 9v21" stroke="#e0a000" stroke-width="5"/><path d="M50 9v21" stroke="${D}" stroke-width="1.2" opacity=".35"/><path d="M33 16q6-5 12-5" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>`,
    `<path d="M22 30Q50 22 78 30L77 38Q50 30 23 38z" fill="#e8283c" ${st}/><path d="M76 33Q86 30 92 36M77 35Q86 38 90 46" stroke="#e8283c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M76 33Q86 30 92 36M77 35Q86 38 90 46" stroke="${D}" stroke-width="1.2" fill="none" opacity=".5"/><circle cx="50" cy="31" r="4.2" fill="#fff" ${st}/><circle cx="50" cy="31" r="1.8" fill="#e8283c"/>`,
    `<path d="M30 28Q30 11 50 10Q70 11 70 28z" fill="#8a7a5c" ${st}/><path d="M38 12Q50 18 62 12" stroke="#6b5c40" stroke-width="2" fill="none"/><path d="M14 31Q50 20 86 31Q78 37 50 36Q22 37 14 31z" fill="#7a6a4c" ${st}/><rect x="30" y="23" width="40" height="5.5" fill="#3a2a1f"/><path d="M18 30l64 0" stroke="#c9b88a" stroke-width="1" stroke-dasharray="2 2" opacity=".6"/>`,
    `<path d="M24 31Q16 22 30 14Q48 6 70 13Q84 18 76 29Q60 25 46 26Q32 27 24 31z" fill="#c0263a" ${st}/><rect x="28" y="27" width="46" height="6" rx="3" fill="#2a2440" ${st}/><path d="M50 10q0-5 2-6" stroke="${D}" stroke-width="2.4" stroke-linecap="round"/><path d="M34 15q10-5 20-5" stroke="#fff" stroke-width="2.6" opacity=".3" fill="none" stroke-linecap="round"/>`,
    `<defs><linearGradient id="${id}kt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a4e"/><stop offset="1" stop-color="#b3121f"/></linearGradient></defs><path d="M21 38q0-30 29-31q29 1 29 31q-29-10-58 0z" fill="url(#${id}kt)" ${st}/><path d="M30 18q10-7 20-7M58 12q8 3 12 9" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="33" cy="22" r="2.3"/><circle cx="46" cy="15" r="2.3"/><circle cx="60" cy="17" r="2.3"/><circle cx="40" cy="30" r="2.1"/><circle cx="53" cy="25" r="2.1"/><circle cx="68" cy="27" r="2.1"/><circle cx="28" cy="32" r="1.8"/></g><path d="M21 38q29-10 58 0" stroke="#7a0a14" stroke-width="3.2" fill="none"/><path d="M76 33q6-3 9 1q0 5-6 5z" fill="#c42a22" ${st}/><path d="M80 38q8 5 9 15q-5 0-7-3q-1-6-5-9zM79 38q2 9-2 16q-4-2-4-5q2-6 1-10z" fill="#d8352b" ${st}/>`,
    `<defs><linearGradient id="${id}ha" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset="1" stop-color="#1e120a"/></linearGradient></defs><path d="M22 40q-3-17 8-25q6-6 16-7q-4-6 4-9q18-2 26 10q8 4 7 14q5 8 0 17q-6-7-14-8q-9 2-18 0q-9-2-16 1q-7 2-13 7z" fill="url(#${id}ha)" ${st}/><path d="M50 1q-6 9 2 16M62 6q-4 7 1 13M38 14q6-3 12-1" stroke="#8a5a36" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M57 4q12 3 16 13" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/>`,
    `<defs><radialGradient id="${id}rh" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#bfe8ff" stop-opacity=".18"/><stop offset="1" stop-color="#7fb8ff" stop-opacity=".3"/></radialGradient></defs><path d="M15 55a35 35 0 0 1 70 0" fill="url(#${id}rh)" stroke="#e8f0ff" stroke-width="5"/><path d="M15 55a35 35 0 0 1 70 0" fill="none" stroke="${D}" stroke-width="1.6"/><path d="M26 32q8-10 20-12" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/><path d="M62 21V6" stroke="${D}" stroke-width="2.8"/><circle cx="62" cy="5" r="4" fill="#ff5a4e" stroke="${D}" stroke-width="1.6"/><circle cx="60.8" cy="3.8" r="1.2" fill="#fff" opacity=".8"/><rect x="9" y="44" width="11" height="16" rx="4" fill="#d7dbe6" ${st}/><rect x="80" y="44" width="11" height="16" rx="4" fill="#d7dbe6" ${st}/><circle cx="14.5" cy="52" r="2.2" fill="#3ad7ff"/><circle cx="85.5" cy="52" r="2.2" fill="#3ad7ff"/>`,
    `<g ${st}><circle cx="22" cy="34" r="8" fill="#ff5fa2"/><circle cx="15" cy="44" r="8" fill="#ffd23f"/><circle cx="16" cy="56" r="7.5" fill="#3ad7ff"/><circle cx="78" cy="34" r="8" fill="#9dff3a"/><circle cx="85" cy="44" r="8" fill="#ff8a1f"/><circle cx="84" cy="56" r="7.5" fill="#a78bff"/></g><g fill="#fff" opacity=".45"><circle cx="20" cy="31" r="2"/><circle cx="13" cy="41" r="2"/><circle cx="14" cy="53" r="2"/><circle cx="76" cy="31" r="2"/><circle cx="83" cy="41" r="2"/><circle cx="82" cy="53" r="2"/></g><path d="M39 28l11-22 11 22z" fill="#6c5ce7" ${st}/><path d="M43 20h14M46 13h8" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="6" r="4" fill="#ff5a4e" stroke="${D}" stroke-width="1.6"/><path d="M36 28h28" stroke="${D}" stroke-width="3.4" stroke-linecap="round"/>`,
  ][av.h] || '';
  const defs = `<defs><radialGradient id="${id}g" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${lo}"/></radialGradient><filter id="${id}f" x="-25%" y="-25%" width="150%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="b"/><feSpecularLighting in="b" surfaceScale="2.6" specularConstant=".8" specularExponent="20" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".55" result="lit"/><feDropShadow in="lit" dx="0" dy="1.6" stdDeviation="1.1" flood-color="#000" flood-opacity=".35"/></filter><linearGradient id="${id}au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f2b600"/></linearGradient><clipPath id="${id}c">${shape}</clipPath></defs>`;
  return `<svg viewBox="0 0 100 100" class="av-svg" aria-hidden="true">${defs}<g transform="${avFit(av)}" data-fit="1"><ellipse cx="50" cy="96" rx="28" ry="3.5" fill="#000" opacity=".25"/><g filter="url(#${id}f)">${back}</g>${body}${light}${front}${cheeks}${eyes}${mouth}${whiskers}<g filter="url(#${id}f)">${hat}</g></g></svg>`;
}
// Sammler-Rang aus der Pokal-Vitrine (t.pvl = {l, n, c}): Aura hinter dem Avatar + kleines Pokal-Abzeichen
const shnCls = (t) => { const k = (t?.pvl?.x || []).find((z) => z.startsWith('s-n-')); return k ? 'shn shn-' + k.slice(4) : ''; };
const pvlBadge = (t) => (t?.pvl?.l ? `<i class="pvb pvb${t.pvl.l}" title="${esc(t.pvl.n)} · ${t.pvl.c} Pokale">${icon('trophy')}</i>` : '');
// Avatar-Extras aus Pokalen (Krone/Narrenkappe – nur eine Kopfbedeckung –, Heiligenschein, Fliegen)
// Champion-Gürtel (Titelgürtel): Lederband mit Nieten, goldene Seitenplatten, große Mittelplatte mit Krone + Rubin
function beltSvg(cls = '', id = 'cb' + (++AV_N)) {
  return `<svg viewBox="0 0 120 48" class="${cls}" aria-hidden="true"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset=".45" stop-color="#ffc83a"/><stop offset="1" stop-color="#b37400"/></linearGradient>`
    + `<linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1414"/><stop offset=".5" stop-color="#1c0808"/><stop offset="1" stop-color="#2a0e0e"/></linearGradient>`
    + `<radialGradient id="${id}r" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff9aa8"/><stop offset=".5" stop-color="#e0153a"/><stop offset="1" stop-color="#7a0018"/></radialGradient></defs>`
    + `<path d="M2 15 Q60 22 118 15 V33 Q60 40 2 33Z" fill="url(#${id}l)" stroke="#0d0303" stroke-width="1"/>`
    + `<path d="M2 17.5 Q60 24.5 118 17.5 M2 30.5 Q60 37.5 118 30.5" fill="none" stroke="#c9952a" stroke-width=".8" stroke-dasharray="2 1.6" opacity=".8"/>`
    + [12, 26, 94, 108].map((x) => `<rect x="${x - 5}" y="${(x < 60 ? 15.5 + (x / 60) * 3 : 15.5 + ((120 - x) / 60) * 3).toFixed(1)}" width="10" height="15" rx="2.5" fill="url(#${id}g)" stroke="#7a4a00" stroke-width=".8"/><circle cx="${x}" cy="${(x < 60 ? 23 + (x / 60) * 3 : 23 + ((120 - x) / 60) * 3).toFixed(1)}" r="2" fill="#fff6cf" stroke="#7a4a00" stroke-width=".6"/>`).join('')
    + `<path d="M60 2 C76 2 86 9 86 25 C86 39 74 46 60 46 C46 46 34 39 34 25 C34 9 44 2 60 2Z" fill="url(#${id}g)" stroke="#6b3f00" stroke-width="1.2"/>`
    + `<path d="M60 6.5 C73 6.5 81.5 12 81.5 25 C81.5 36.5 72 41.5 60 41.5 C48 41.5 38.5 36.5 38.5 25 C38.5 12 47 6.5 60 6.5Z" fill="none" stroke="#8a5600" stroke-width=".9"/>`
    + `<path d="M48 22 L51 13.5 L55.5 19 L60 11 L64.5 19 L69 13.5 L72 22Z" fill="#fff4c2" stroke="#7a4a00" stroke-width=".9" stroke-linejoin="round"/>`
    + `<rect x="47.5" y="22" width="25" height="3" rx="1" fill="#e9b22c" stroke="#7a4a00" stroke-width=".7"/>`
    + `<rect x="47" y="27" width="26" height="12" rx="2.5" fill="#2a0e0e" stroke="#7a4a00" stroke-width=".8"/>`
    + `<path d="M60.0 26.8 L61.5 30.9 L65.9 31.1 L62.5 33.8 L63.6 38.0 L60.0 35.6 L56.4 38.0 L57.5 33.8 L54.1 31.1 L58.5 30.9Z" fill="#fff4c2" stroke="#7a4a00" stroke-width=".7" stroke-linejoin="round"/>`
    + `<path d="M40 14 Q50 5 60 4.5" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55"/></svg>`;
}
function pvxHtml(t) {
  const x = t.pvl?.x || []; if (!x.length) return '';
  let h = '';
  if (x.includes('halo')) h += '<i class="avx avx-halo"></i>';
  if (x.includes('crown')) h += `<i class="avx avx-crown"><svg viewBox="0 0 40 24"><path d="M3 22 1 5l10 8L20 1l9 12 10-8-2 17z" fill="#ffc83a" stroke="#7a4a00" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="15" r="2.6" fill="#ff4d6d"/><circle cx="9" cy="17" r="1.8" fill="#4dd2ff"/><circle cx="31" cy="17" r="1.8" fill="#4dd2ff"/></svg></i>`;
  else if (x.includes('jester')) h += `<i class="avx avx-jester"><svg viewBox="0 0 44 28"><path d="M6 26C4 14 2 9 1 6c7 1 12 5 16 11 1-8 3-13 5-16 2 3 4 8 5 16 4-6 9-10 16-11-1 3-3 8-5 20z" fill="#a23be0" stroke="#2a0b3a" stroke-width="2" stroke-linejoin="round"/><path d="M22 1c2 3 4 8 5 16-2 4-8 4-10 0 1-8 3-13 5-16z" fill="#2fbf71" stroke="#2a0b3a" stroke-width="2" stroke-linejoin="round"/><circle cx="1.8" cy="6" r="2.4" fill="#ffd23f" stroke="#2a0b3a" stroke-width="1.4"/><circle cx="22" cy="2" r="2.4" fill="#ffd23f" stroke="#2a0b3a" stroke-width="1.4"/><circle cx="42.2" cy="6" r="2.4" fill="#ffd23f" stroke="#2a0b3a" stroke-width="1.4"/></svg></i>`;
  if (x.includes('flies')) h += '<i class="avx avx-flies"><b></b><b></b><b></b></i>';
  if (x.includes('bdayhat')) h += '<i class="avx avx-bday"><svg viewBox="0 0 30 34"><path d="M15 2 3 32h24z" fill="#ff5fa2" stroke="#3a0b22" stroke-width="2" stroke-linejoin="round"/><path d="M8 20h14M11 12h8" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="3" r="3.4" fill="#ffd23f" stroke="#3a0b22" stroke-width="1.6"/></svg></i>';
  if (x.includes('sparks')) h += '<i class="avx avx-sparks"><b></b><b></b><b></b><b></b></i>';
  if (x.includes('egg-badge')) h += `<i class="avx avx-egg" title="Easter-Egg-Jäger">${icon('search')}</i>`;
  if (x.includes('belt')) h += `<i class="avx avx-belt" title="Champion-Gürtel${t.pvl.cb != null ? ` · seit ${t.pvl.cb} Tag${t.pvl.cb === 1 ? '' : 'en'}` : ''}">${beltSvg()}</i>`;
  for (const k of x) {
    if (k === 's-snow') h += '<i class="avx shx shx-snow"><b></b><b></b><b></b><b></b><b></b></i>';
    else if (k === 's-hearts') h += `<i class="avx shx shx-float shx-hearts">${'<b><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.6 6c-2.1 4.4-9.6 9-9.6 9z"/></svg></b>'.repeat(3)}</i>`;
    else if (k === 's-notes') h += `<i class="avx shx shx-float shx-notes">${'<b><svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zm12-2a3 3 0 1 1-3-3 3 3 0 0 1 3 3z"/></svg></b>'.repeat(3)}</i>`;
    else if (k === 's-bubbles') h += '<i class="avx shx shx-float shx-bubbles"><b></b><b></b><b></b><b></b></i>';
    else if (k === 's-orbit') h += '<i class="avx shx shx-orbit"><b></b><b></b></i>';
    else if (k === 's-fireflies') h += '<i class="avx shx shx-fly"><b></b><b></b><b></b><b></b><b></b></i>';
    else if (k === 's-bolts') h += `<i class="avx shx shx-bolts">${'<b><svg viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg></b>'.repeat(3)}</i>`;
    else if (k === 's-pixels') h += '<i class="avx shx shx-snow shx-pix"><b></b><b></b><b></b><b></b><b></b></i>';
    else if (k === 's-leaves') h += `<i class="avx shx shx-snow shx-leaf">${'<b><svg viewBox="0 0 24 24"><path d="M5 19C5 9 11 4 21 3c0 10-5 16-15 16zM5 19l8-8"/></svg></b>'.repeat(4)}</i>`;
    else if (k.startsWith('s-a-')) h += `<i class="avx shx shx-aura shx-${k.slice(2)}"></i>`;
    else if (k === 's-p-iss') h += '<i class="avx shx shx-issorb" title="Raumstation ISS"><b><svg viewBox="0 0 60 30"><defs><linearGradient id="issp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0b548"/><stop offset=".55" stop-color="#b8741c"/><stop offset="1" stop-color="#6a3c0c"/></linearGradient><linearGradient id="issm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c0cf"/></linearGradient></defs><rect x="3" y="2" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M3 4.75h7M3 7.5h7M3 10.25h7M6.5 2v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="3" y="17" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M3 19.75h7M3 22.5h7M3 25.25h7M6.5 17v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="11" y="2" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M11 4.75h7M11 7.5h7M11 10.25h7M14.5 2v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="11" y="17" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M11 19.75h7M11 22.5h7M11 25.25h7M14.5 17v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="42" y="2" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M42 4.75h7M42 7.5h7M42 10.25h7M45.5 2v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="42" y="17" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M42 19.75h7M42 22.5h7M42 25.25h7M45.5 17v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="50" y="2" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M50 4.75h7M50 7.5h7M50 10.25h7M53.5 2v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="50" y="17" width="7" height="11" rx=".6" fill="url(#issp)" stroke="#3a2406" stroke-width=".5"/><path d="M50 19.75h7M50 22.5h7M50 25.25h7M53.5 17v11" stroke="#f3c56a" stroke-width=".35" opacity=".8"/><rect x="2" y="13.6" width="56" height="2.8" fill="#8a93a8" stroke="#2a2440" stroke-width=".5"/><path d="M4 13.6l2 2.8 2-2.8 2 2.8 2-2.8 2 2.8 2-2.8 2 2.8 2-2.8M38 13.6l2 2.8 2-2.8 2 2.8 2-2.8 2 2.8 2-2.8 2 2.8 2-2.8 2 2.8" stroke="#cfd5e2" stroke-width=".4" fill="none"/><path d="M20 9l3 4h-3zM40 9l-3 4h3z" fill="#e8ebf2" stroke="#2a2440" stroke-width=".4"/><rect x="19" y="18" width="4" height="8" fill="#f4f6fa" stroke="#2a2440" stroke-width=".4"/><rect x="37" y="18" width="4" height="8" fill="#f4f6fa" stroke="#2a2440" stroke-width=".4"/><path d="M19 20h4M19 22h4M19 24h4M37 20h4M37 22h4M37 24h4" stroke="#b9c0cf" stroke-width=".3"/><rect x="23" y="11.5" width="14" height="7" rx="3.5" fill="url(#issm)" stroke="#2a2440" stroke-width=".6"/><rect x="27.5" y="4" width="5" height="22" rx="2.5" fill="url(#issm)" stroke="#2a2440" stroke-width=".6"/><path d="M27.5 9h5M27.5 21h5M26 11.5v7M34 11.5v7" stroke="#9aa3b5" stroke-width=".4"/><circle cx="30" cy="15" r="1.3" fill="#3ad7ff" stroke="#2a2440" stroke-width=".3"/><path d="M30 4V1.5" stroke="#2a2440" stroke-width=".6"/><circle cx="30" cy="1.4" r=".9" fill="#ff5a4e"/></svg></b></i>';
    else if (k === 's-p-dragon') h += '<i class="avx shx shx-pet" title="Mini-Drache"><svg viewBox="0 0 32 32"><path d="M9 26c-4-2-5-8-2-12 2-3 6-4 9-3l2-6 3 5 4-2-1 5c3 2 4 6 3 9-1 4-6 6-10 6z" fill="#5ad16a" stroke="#123d18" stroke-width="2" stroke-linejoin="round"/><path d="M10 15 3 9l3 9z" fill="#9be86a" stroke="#123d18" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="15" r="1.8" fill="#123d18"/><path d="M14 22h8" stroke="#123d18" stroke-width="1.6" stroke-linecap="round"/><path d="M26 18c2 0 4 1 5 3" stroke="#ff8a1f" stroke-width="2" stroke-linecap="round"/></svg></i>';
    else if (k === 's-p-penguin') h += '<i class="avx shx shx-pet" title="Pinguin"><svg viewBox="0 0 32 32"><path d="M16 3c6 0 8 6 8 12s1 10-2 13H10c-3-3-2-7-2-13s2-12 8-12z" fill="#2a3346" stroke="#0b0f18" stroke-width="2"/><path d="M16 10c4 0 5 5 5 10s-1 6-5 6-5-1-5-6 1-10 5-10z" fill="#fff"/><circle cx="13.5" cy="9" r="1.5" fill="#fff"/><circle cx="18.5" cy="9" r="1.5" fill="#fff"/><path d="M14 12h4l-2 2z" fill="#ffb21a"/><path d="M11 29h4M17 29h4" stroke="#ffb21a" stroke-width="2.4" stroke-linecap="round"/></svg></i>';
    else if (k === 's-p-bee') h += '<i class="avx shx shx-pet shx-petbee" title="Biene"><svg viewBox="0 0 32 32"><ellipse cx="11" cy="9" rx="5" ry="6" fill="rgba(220,240,255,.85)" stroke="#5a6a80" stroke-width="1.4"/><ellipse cx="20" cy="9" rx="5" ry="6" fill="rgba(220,240,255,.85)" stroke="#5a6a80" stroke-width="1.4"/><ellipse cx="16" cy="19" rx="10" ry="8" fill="#ffd23f" stroke="#2a1a00" stroke-width="2"/><path d="M12 12v14M17 11v16M22 13v12" stroke="#2a1a00" stroke-width="2.6"/><circle cx="8" cy="18" r="1.6" fill="#2a1a00"/></svg></i>';
    else if (k.startsWith('s-r-')) h += `<i class="avx shx shx-ring shx-${k.slice(2)}"></i>`;
    else if (k === 's-p-cat') h += '<i class="avx shx shx-pet" title="Katze"><svg viewBox="0 0 32 32"><path d="M6 12 5 3l7 5h8l7-5-1 9c2 3 2 8-1 11-3 4-15 4-18 0-3-3-3-8-1-11z" fill="#ffb347" stroke="#3a2006" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="17" r="1.8" fill="#3a2006"/><circle cx="20" cy="17" r="1.8" fill="#3a2006"/><path d="M14.5 21h3l-1.5 1.6z" fill="#ff6f91"/><path d="M4 19h6M4 22h6M22 19h6M22 22h6" stroke="#3a2006" stroke-width="1.2"/></svg></i>';
    else if (k === 's-p-duck') h += '<i class="avx shx shx-pet" title="Ente"><svg viewBox="0 0 32 32"><path d="M5 18c0 7 6 10 13 10s11-4 11-9c0-4-3-5-6-4 1-3 0-9-7-9-6 0-8 5-7 9-2-1-4 0-4 3z" fill="#ffd23f" stroke="#5a3a00" stroke-width="2" stroke-linejoin="round"/><path d="M8 13 2 14l6 3z" fill="#ff8a1f" stroke="#5a3a00" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10.5" r="1.6" fill="#2a1a00"/></svg></i>';
    else if (k === 's-p-ghost') h += '<i class="avx shx shx-pet shx-petfly" title="Mini-Geist"><svg viewBox="0 0 32 32"><path d="M6 29V14a10 10 0 0 1 20 0v15l-3.3-3-3.4 3-3.3-3-3.4 3-3.3-3z" fill="#f4f1ff" stroke="#3b2f6b" stroke-width="2" stroke-linejoin="round"/><circle cx="12.5" cy="14" r="2" fill="#3b2f6b"/><circle cx="19.5" cy="14" r="2" fill="#3b2f6b"/><ellipse cx="16" cy="20" rx="2" ry="2.5" fill="#3b2f6b"/></svg></i>';
  }
  if (t.pvl?.p) h += `<i class="avx avx-prest" title="Prestige ${t.pvl.p}">${icon('star')}${t.pvl.p > 1 ? `<b>${t.pvl.p}</b>` : ''}</i>`;
  return h;
}
// Joker vom Gamemaster (am Team/Spieler im laufenden Spiel)
const gjHtml = (t) => (!t?.gj ? '' : `<i class="avx avx-gj" title="${t.gj.x2 ? `${t.gj.x2}× doppelte Punkte` : ''}${t.gj.x2 && t.gj.shield ? ' · ' : ''}${t.gj.shield ? `${t.gj.shield}× Schutzschild` : ''}">${t.gj.x2 ? `${icon('zap')}` : ''}${t.gj.shield ? icon('shield') : ''}</i>`);
const pvRing = (t) => { const x = t?.pvl?.x || []; return x.includes('set-g') ? 'set-g' : x.includes('set-s') ? 'set-s' : x.includes('set-b') ? 'set-b' : ''; };
const avatar = (t, cls = '') => (!t ? '' : t.av ? `<span class="avatar face ${cls} ${t.pvl?.l ? 'pvl pvl' + t.pvl.l : ''} ${t.pvl?.x?.length || t.pvl?.p || t.gj ? 'pvx' : ''} ${pvRing(t)} ${t.pvl?.x?.includes('belt') ? 'belted' : ''}" style="--c:${t.color}">${avatarSvg(t.av)}${pvxHtml(t)}${pvlBadge(t)}${gjHtml(t)}</span>` : `<span class="avatar ${cls}" style="--c:${t.color}">${esc(initials(t.name))}${gjHtml(t)}</span>`);
const tName = (t) => (t ? `${avatar(t)}<span>${esc(t.name)}</span>` : '');
const teamChip = (t, extra = '') => (t ? `<span class="chip" style="--c:${t.color}">${avatar(t)}${esc(t.name)}${extra}</span>` : '');

// Brett-Titel mit Runde, z. B. "Runde 2 · Doppelte Punkte"
const boardTitle = (s) => (s.rounds > 1 ? `Runde ${s.round} von ${s.rounds} · ${s.title}` : s.title);
// Kurze Einblendung beim Rundenwechsel
let shownRound = null;
function roundOverlay(s) {
  if (shownRound === null) { shownRound = s.round; return; }
  if (!s.round || s.round <= shownRound) { shownRound = s.round || shownRound; return; }
  shownRound = s.round;
  const el = document.createElement('div');
  el.className = 'round-overlay';
  el.innerHTML = `<div><div class="eyebrow">Weiter geht es mit</div><div class="banner">Runde ${s.round}</div><div class="muted">Neue Fragen${s.round === 2 ? ' – doppelte Punkte' : ''}</div></div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), 3200);
  setTimeout(() => el.remove(), 3800);
}

// ---------- Wie kommen Mitspieler ins Spiel? ----------
// online + im Adressbuch → feste Seite + PIN; online ohne Adressbuch → Tunnel-Link; sonst WLAN-Adresse
function joinInfo(s, info) {
  const o = s.online || {};
  const lan = (info?.urls?.[0] || location.origin).replace(/\/$/, '');
  const pretty = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (o.enabled && o.status === 'online' && o.published && o.joinUrl)
    return { mode: 'online', show: pretty(o.joinUrl), link: o.joinUrl.replace(/\/?$/, '/') + '?pin=' + s.pin, note: 'Funktioniert überall – WLAN, mobiles Internet, Discord' };
  if (o.enabled && o.status === 'online' && o.url)
    return { mode: 'tunnel', show: pretty(o.url), link: o.url + '/?pin=' + s.pin, note: 'Online-Link (Adressbuch gerade nicht erreichbar)' };
  const wait = o.enabled && ['starting', 'downloading', 'checking', 'error'].includes(o.status) && o.status !== 'off';
  return { mode: 'lan', show: pretty(lan), link: lan + '/?pin=' + s.pin,
    note: wait ? `Online-Zugang wird ${o.status === 'checking' ? 'geprüft' : o.status === 'error' ? 'neu verbunden' : 'eingerichtet'}${o.progress != null ? ` (${o.progress} %)` : ''} – bis dahin nur im WLAN` : o.enabled ? 'Online-Zugang nicht verfügbar – nur im selben WLAN' : 'Nur im selben WLAN' };
}

// ---------- Spielbrett ----------
function renderBoard(board, { onPick, title, cursor } = {}) {
  const rows = Math.max(...board.map((c) => c.cells.length));
  const el = document.createElement('div');
  el.className = 'board';
  el.style.gridTemplateColumns = `repeat(${board.length}, 1fr)`;
  if (title) { const t = document.createElement('div'); t.className = 'boardtitle'; t.textContent = title; el.appendChild(t); }
  board.forEach((c) => { const d = document.createElement('div'); d.className = 'cat'; d.textContent = c.name; el.appendChild(d); });
  for (let r = 0; r < rows; r++) {
    board.forEach((c, ci) => {
      const cell = c.cells[r];
      const d = document.createElement('div');
      d.className = 'cell';
      if (!cell) { d.style.visibility = 'hidden'; el.appendChild(d); return; }
      d.textContent = cell.points;
      if (cell.used) d.classList.add('used');
      if (cell.dd) d.classList.add('dd');
      if (cursor && cursor.c === ci && cursor.q === r && !cell.used) d.classList.add('cursor'); // per Stream Deck markiert
      if (onPick) { d.classList.add('clickable'); d.onclick = (e) => onPick(ci, r, e); }
      el.appendChild(d);
    });
  }
  return el;
}

// ---------- Punkteleiste der Teams ----------
// Punkte, die +/- am Team gerade vergeben (Feldwert, Einsatz oder kleinster Feldwert)
function teamStep(s, t) {
  if (s.state === 'question' || s.state === 'answer') return { pts: s.current?.points ?? 0, award: true };
  if (s.state === 'finalAnswer') return { pts: s.final?.wagers?.[t.id] ?? 0, award: true };
  const vals = (s.board || []).flatMap((c) => c.cells.map((x) => x.points));
  return { pts: vals.length ? Math.min(...vals) : 100, award: false };
}
function renderTeams(s, { meTeam, controls = false, extra = null } = {}) {
  const locked = s.buzz?.locked || [];
  return `<div class="teams">${s.teams.map((t) => {
    const aw = s.awards?.[t.id];
    const buzzed = s.buzz?.winner?.teamId === t.id;
    return `<div class="team ${s.turn === t.id && ['board', 'wager'].includes(s.state) ? 'turn' : ''} ${buzzed ? 'buzzed-team' : ''} ${locked.includes(t.id) ? 'locked' : ''} ${meTeam === t.id ? 'mine' : ''} ${t.pvl?.x?.includes('rainbow') ? 'rainbow' : ''} ${shnCls(t)} ${t.pvl?.x?.includes('plate') ? 'plate' : ''}" style="--c:${t.color}">
      ${avatar(t, 'lg')}<div class="tn">${esc(t.name)}</div>${t.title ? titleTag(t.title) : ''}
      <div class="ts ${t.score < 0 ? 'neg' : ''}">${t.score}</div>
      ${aw ? `<div class="aw ${aw.val > 0 ? 'plus' : 'minus'}">${aw.delta ? (aw.delta > 0 ? '+' : '') + aw.delta : aw.val > 0 ? 'richtig' : 'falsch'}</div>` : ''}
      ${s.settings.solo || !t.members.length ? '' : `<div class="tm">${t.members.map((m) => `<span class="tmm">${m.av ? `<i class="mface">${avatarSvg(m.av)}</i>` : ''}${esc(m.name)}</span>`).join('')}</div>`}
      ${extra ? extra(t) : ''}
      ${controls && s.state !== 'lobby' && s.state !== 'end' ? (() => { const st = teamStep(s, t); return `<div class="tctl">
        <button class="sm ${st.award && aw?.val < 0 ? 'danger' : ''}" data-tp="${t.id}" data-dir="-1" title="${st.award ? 'Falsch' : 'Punkte abziehen'}">${icon('x')}${st.award ? '' : '−' + st.pts}</button>
        <button class="sm ${st.award && aw?.val > 0 ? 'success' : ''}" data-tp="${t.id}" data-dir="1" title="${st.award ? 'Richtig' : 'Punkte dazu'}">${icon(st.award ? 'check' : 'plus')}+${st.pts}</button></div>`; })() : ''}
    </div>`;
  }).join('')}</div>`;
}

// Endwertung/Treppchen: Einblend-Animation nur beim ersten Zeigen – bei jedem weiteren Update (Ergebnisbild, Chat, Erfolge …) bleibt alles stehen
const END_SEEN = new Set();
function endStill(s, kind) { const k = `${kind}:${s.pin}:${s.gid || ''}:${s.night?.games?.length ?? ''}:${s.state}`; if (END_SEEN.has(k)) return ' still'; END_SEEN.add(k); return ''; }
function renderPodium(s) {
  const sorted = [...s.teams].sort((a, b) => b.score - a.score);
  // Alle gleich (z. B. alle 0 Punkte) → kein Sieger, keine Medaillen (sonst wären alle gelb)
  const medal = sorted.length > 1 && sorted.every((t) => t.score === sorted[0].score) ? [] : ['gold', 'silver', 'bronze'];
  let place = 0;
  return `<div class="ranking${endStill(s, 'rk')} ${sorted.length > 8 ? 'many' : ''}" style="--rr:${Math.ceil(sorted.length / (sorted.length > 16 ? 3 : 2))}">${sorted.map((t, i) => {
    if (i === 0 || t.score !== sorted[i - 1].score) place = i; // Gleichstand = gleicher Platz
    const m = medal[place];
    return `<div class="rank-row ${m || ''}" style="--c:${t.color}">
      <div class="trophy">${m ? icon('trophy') : `<span>${place + 1}</span>`}</div>
      ${avatar(t, 'lg')}
      <div class="rank-name"><b>${esc(t.name)}</b>${!s.settings.solo && t.members.length ? `<small>${t.members.map((x) => esc(x.name)).join(', ')}</small>` : ''}</div>
      <div class="rank-score"><small>Punkte</small>${t.score}</div></div>`;
  }).join('')}</div>`;
}

// ---------- „Der Dümmste fliegt“ ----------
const isD = (s) => s.settings?.mode === 'duemmste';
function renderLives(s, { controls = false, meTeam } = {}) {
  const d = s.d; if (!d) return '';
  if (d.big && s.teams.length > 6) return dgLives(s, { controls, meTeam });
  const order = [...s.teams].sort((a, b) => (d.lives[b.id] ?? 0) - (d.lives[a.id] ?? 0));
  return `<div class="lives">${order.map((t) => {
    const l = d.lives[t.id] ?? 0, out = l === 0;
    const st = d.stats?.[t.id];
    return `<div class="life ${out ? 'out' : ''} ${d.turn === t.id && s.state === 'dround' ? 'turn' : ''} ${meTeam === t.id ? 'mine' : ''} ${d.loser === t.id && s.state === 'dresult' ? 'hit' : ''}" style="--c:${t.color}">
      ${d.turn === t.id && s.state === 'dround' ? '<div class="ldran">dran</div>' : ''}
      <div class="lhead">${avatar(t)}<div class="ln">${esc(t.name)}</div></div>
      <div class="hearts">${out ? `${icon('skull')}<span>raus</span>` : Array.from({ length: d.maxLives }, (_, i) => `<span class="h ${i < l ? 'on' : ''}">${icon('heart')}</span>`).join('')}</div>
      ${st && s.state !== 'dready' ? `<div class="ls"><span class="r">${icon('check')}${st.right}</span><span class="w">${icon('x')}${st.wrong}</span></div>` : ''}
      ${controls ? `<div class="tctl"><button class="sm" data-dlife="${t.id}" data-dir="-1" title="Leben abziehen">−${icon('heart')}</button><button class="sm" data-dlife="${t.id}" data-dir="1" title="Leben dazu">+${icon('heart')}</button></div>` : ''}
    </div>`;
  }).join('')}</div>`;
}
// Alle falsch beantworteten Fragen der Runde (wer, Frage, richtige Antwort)
function renderWrong(s, { compact = false, edit = false } = {}) {
  const w = s.d?.wrong || [];
  if (!w.length) return `<div class="wrong-list empty">In dieser Runde wurde keine Frage falsch beantwortet.</div>`;
  return `<div class="wrong-list ${compact ? 'compact' : ''}"><div class="eyebrow">Falsch beantwortet (${w.length})</div>${w.map((l) => { const t = teamById(s, l.teamId);
    return `<div class="wrow" style="--c:${t?.color}"><span class="wn">${esc(t?.name || '')}</span><span class="wq">${esc(l.question)}</span><span class="wa">${icon('check')}${esc(l.answer)}</span>${typeof dRecHas === 'function' && dRecHas(l.id) ? `<button class="ghost wplay" data-wplay="${l.id}" title="Aufnahme anhören (nur du hörst sie)">${icon('play')}Anhören</button>` : ''}${edit && l.id ? `<input class="wsaid-in" data-wid="${l.id}" maxlength="80" autocomplete="off" placeholder="Was wurde gesagt? (nur für dich)" value="${esc(l.said || '')}">` : l.said ? `<span class="wsaid">${icon('x')}${esc(l.said)}</span>` : ''}</div>`; }).join('')}</div>`;
}
function dRanking(s) {
  const d = s.d;
  const alive = d.alive.map((id) => teamById(s, id)).filter(Boolean).sort((a, b) => (d.lives?.[b.id] ?? 0) - (d.lives?.[a.id] ?? 0)); // Spiel vorzeitig beendet: mehr Leben = weiter vorne
  const out = [...d.out].reverse().map((o) => ({ t: teamById(s, o.teamId), round: o.round })).filter((x) => x.t);
  const rows = [...alive.map((t) => ({ t, note: 'überlebt' })), ...out.map((x) => ({ t: x.t, note: `raus in Runde ${x.round}` }))];
  const medal = ['gold', 'silver', 'bronze'];
  const pl = (i) => (d.big && rows[i].note.startsWith('raus') ? rows.findIndex((r) => r.note === rows[i].note) : i); // Große Runde: gleichzeitig raus = gleicher Platz
  return `<div class="ranking ${rows.length > 8 ? 'many' : ''}" style="--rr:${Math.ceil(rows.length / (rows.length > 16 ? 3 : 2))}">${rows.map((r, i) => `<div class="rank-row ${medal[pl(i)] || ''}" style="--c:${r.t.color}"><div class="trophy">${pl(i) < 3 ? icon('trophy') : `<span>${pl(i) + 1}</span>`}</div>${avatar(r.t, 'lg')}<div class="rank-name"><b>${esc(r.t.name)}</b><small>${r.note}</small></div><div class="rank-score"><small>Leben</small>${d.lives[r.t.id] ?? 0}</div></div>`).join('')}</div>`;
}
// ----- Große Runde: alle bekommen dieselbe Frage -----
const dgOn = (s) => isD(s) && s.d?.big && !(s.d.fin && !['dready', 'dresult'].includes(s.state)); // im Finale läuft alles klassisch
const dgWho = (s, ids) => `<span class="dg-who">${ids.map((id) => { const t = teamById(s, id); return t ? `<span class="dg-p" style="--c:${t.color}">${avatar(t)}<b>${esc(t.name)}</b></span>` : ''; }).join('')}</span>`;
function dgLives(s, { controls = false, meTeam } = {}) { // viele Spieler: kleine Kärtchen statt großer
  const d = s.d; if (!d) return '';
  const l = [...s.teams].sort((a, b) => (d.lives[b.id] ?? 0) - (d.lives[a.id] ?? 0));
  return `<div class="dg-lives">${l.map((t) => { const n = d.lives[t.id] ?? 0; return `<div class="dg-l ${n ? '' : 'out'} ${d.answered?.includes(t.id) || (s.state === 'dvote' && d.voted.includes(t.id)) ? 'done' : ''} ${s.state === 'dresult' && d.losers?.includes(t.id) ? 'hit' : ''} ${meTeam === t.id ? 'mine' : ''}" style="--c:${t.color};--nl:${Math.max(6, ...String(t.name).split(/[\s-]+/).map((w) => w.length + 1))}">${avatar(t)}<b>${esc(t.name)}</b><span class="dg-h">${n ? `${icon('heart')}${n}` : icon('skull')}</span>${controls ? `<span class="dg-c"><button class="ghost" data-dlife="${t.id}" data-dir="-1" title="Leben abziehen">−</button><button class="ghost" data-dlife="${t.id}" data-dir="1" title="Leben dazu">+</button></span>` : ''}</div>`; }).join('')}</div>`;
}
const dgSaid = (l) => (l || []).map((x) => `<span class="dg-s ${x.s ? '' : 'none'}" title="${esc(x.q)}">${x.s ? esc(x.s) : 'keine Antwort'}</span>`).join('');
// Große Runde: Frage, Prüfen und Auflösung einer Runde teilen sich eine Größe (sonst springt der Bildschirm)
const dgFitKey = (s) => (s && dgOn(s) && ['dgplay', 'dgcheck', 'dgshow'].includes(s.state) ? `${s.pin}:dg:${s.night?.games?.length || 0}:${s.d.round}` : '');
function renderDG(s, { host = false, peek = true, me = false } = {}) {
  const d = s.d, q = d.question, T = (id) => teamById(s, id), names = (ids) => ids.map((id) => T(id)?.name).filter(Boolean);
  const media = q?.media && !/youtu|\.(mp3|wav|ogg|m4a)/i.test(q.media) ? mediaHtml(q.media) : '';
  const head = q ? `${me ? '' : `<div class="qhead">${icon('circle-help')}<span>Frage ${d.n} von ${d.nq}</span></div>`}${media}<div class="q">${esc(q.text)}</div>${q.options && s.state !== 'dgshow' ? `<div class="opts">${q.options.map((o, i) => `<div class="opt"><b>${LETTERS[i]}</b><span>${esc(o)}</span></div>`).join('')}</div>` : ''}` : '';
  const list = () => (peek ? `<div class="dg-check">${(d.groups || []).map((x) => `<button class="${x.ok ? 'ok' : 'bad'}" data-dfix="${esc(x.key)}" ${x.none || s.state !== 'dgcheck' ? 'disabled' : ''}>${icon(x.ok ? 'check' : 'x')}<b>${x.none ? 'keine Antwort' : esc(x.t)}</b><small>${esc(names(x.ids).join(', '))}</small></button>`).join('')}</div>` : '');
  if (s.state === 'dready') return `<div class="banner"><small>Der Dümmste fliegt · Große Runde</small>Runde ${d.round + 1}</div><div class="status-line">${d.alive.length} Spieler · ${d.nq} Fragen für alle, dann wird abgestimmt</div>`;
  if (s.state === 'dgplay') return `${head}${host ? hostAnswer(q?.answer, peek, 'Antwort') : ''}${timerHtml()}<div class="status-line">${d.answered.length} von ${d.alive.length} haben geantwortet</div>${host ? list() : ''}`;
  if (s.state === 'dgcheck') return `${head}${host ? `${hostAnswer(q?.answer, peek, 'Antwort')}${peek ? '<div class="status-line">Stimmt die Bewertung? Antwort anklicken, um sie zu ändern</div>' : `<button class="primary" data-peekon>${icon('eye')}Lösung und Antworten einblenden <kbd>L</kbd></button>`}${list()}` : `<div class="status-line">${d.ansN} Antworten sind da – gleich geht es weiter</div>`}`;
  if (s.state === 'dgshow') { const x = d.show;
    return `${head}<div class="dg-right"><b>${x.right.length}</b> von ${x.total} wussten es${x.n ? '' : ' – alle richtig!'}</div>
      ${x.groups.length ? `<div class="dg-wrong">${x.groups.map((w, i) => `<div class="dg-w ${w.hid ? 'hid' : i === x.i - 1 ? 'new' : ''} ${w.none ? 'none' : ''}"><div class="dg-t">${w.none ? 'keine Antwort' : esc(w.t)}</div>${dgWho(s, w.ids)}</div>`).join('')}</div>` : ''}
      ${host && !x.done ? hostAnswer(q?.answer, peek, 'Antwort') : `<div class="answerbox dg-sol ${x.done ? '' : 'hid'}">${icon('check')}${esc(x.answer || '')}</div>`}`; }
  if (s.state === 'dvote') return `<div class="banner"><small>${d.runoff ? 'Gleichstand' : `Runde ${d.round}`}</small>${d.runoff ? 'Stichwahl' : 'Abstimmung'}</div><div class="status-line">${d.runoff ? `Alle stimmen noch einmal ab – ${d.need > 1 ? `${d.need} verlieren` : 'einer verliert'} ein Leben` : d.need > 1 ? `Wählt die ${d.need} dümmsten – ${d.need} verlieren ein Leben` : 'Wer war am dümmsten?'}</div>
      <div class="dg-cands">${d.cands.filter(T).map((id) => `<div class="dg-c1" style="--c:${T(id).color}"><div>${avatar(T(id))}<b>${esc(T(id).name)}</b></div><p>${dgSaid(d.said?.[id])}</p></div>`).join('')}</div>${timerHtml()}<div class="subtle">${d.voted.length} von ${d.voters.length} haben abgestimmt</div>`;
  if (s.state === 'dtie' || s.state === 'dresult') {
    const L = d.losers || [], max = Math.max(1, ...Object.values(d.tally || {}));
    const bars = Object.entries(d.tally || {}).filter(([id, n]) => T(id) && (n || L.includes(id))).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([id, n]) => `<div class="vbar ${L.includes(id) ? 'lose' : ''}" style="--c:${T(id).color}"><span class="vn">${esc(T(id).name)}</span><span class="vt"><span style="width:${(n / max) * 100}%"></span></span><span class="vc">${n}</span></div>`).join('');
    if (s.state === 'dtie') return `<div class="banner"><small>Stichwahl</small>Wieder Gleichstand</div>${bars ? `<div class="vbars">${bars}</div>` : ''}<div class="status-line">${host ? `Such ${d.need === 1 ? 'einen' : d.need} aus` : 'Der Gamemaster entscheidet'}</div>`;
    const gone = L.filter((id) => !(d.lives[id] ?? 0)), hit = L.filter((id) => !gone.includes(id));
    return `${L.length ? '' : '<div class="banner"><small>Keine einzige falsche Antwort</small>Niemand verliert ein Leben</div>'}${bars ? `<div class="vbars">${bars}</div>` : ''}
      ${hit.length ? `<div class="dg-res"><small>${hit.length > 1 ? 'Verlieren' : 'Verliert'} ein Leben</small>${dgWho(s, hit)}</div>` : ''}${gone.length ? `<div class="dg-res gone"><small>${icon('skull')}${gone.length > 1 ? 'Fliegen' : 'Fliegt'} raus</small>${dgWho(s, gone)}</div>` : ''}<div class="subtle">Noch ${d.alive.length} im Spiel</div>`;
  }
  return '';
}
function renderDStage(s, { host = false, peek = true } = {}) {
  const d = s.d; if (!d) return '';
  const T = (id) => teamById(s, id);
  if (s.state !== 'end' && dgOn(s) && !(d.fin && s.state === 'dresult')) return renderDG(s, { host, peek });
  if (s.state === 'end') {
    const w = T(d.winner);
    return `<div class="center">${w ? `<div class="banner"><small>Letzter Überlebender</small>${esc(w.name)}</div>` : '<h1>Endstand</h1>'}</div>${dRanking(s)}`;
  }
  if (s.state === 'dready') return `<div class="banner"><small>Der Dümmste fliegt</small>Runde ${d.round + 1}</div>
    <div class="status-line">${d.alive.length} Spieler · ${Math.round((s.settings.roundTime || 180) / 60 * 10) / 10} Minuten</div>`;
  if (s.state === 'dround') {
    const t = T(d.turn), q = d.question;
    return `${s.listen ? `<div class="listenbadge">${icon('mic')}Antworten werden aufgenommen</div>` : ''}${q?.category && !/^der dümmste fliegt$/i.test(q.category) ? `<div class="qhead">${icon('circle-help')}<span>${esc(q.category)}</span></div>` : ''}
      <div class="dturn"><span class="eyebrow">Dran ist</span><div class="buzzed" style="--c:${t?.color}">${avatar(t, 'lg')}<span>${esc(t?.name || '')}</span></div></div>
      ${q ? `${q.media && !/youtu|\.(mp3|wav|ogg|m4a)/i.test(q.media) ? mediaHtml(q.media) : ''}<div class="q">${esc(q.text)}</div>
        ${q.options ? `<div class="opts">${q.options.map((o, i) => `<div class="opt"><b>${LETTERS[i]}</b><span>${esc(o)}</span></div>`).join('')}</div>` : ''}
        ${host && q.answer ? hostAnswer(q.answer, peek, 'Antwort') : ''}` : ''}
      ${d.overtime ? `<div class="overtime">${icon('timer-off')}Zeit um – ${esc(t?.name || '')} beantwortet noch diese Frage, dann wird abgestimmt</div>` : timerHtml()}
      ${host && d.botSay ? `<div class="botsay">${icon('gamepad-2')}<small>${esc(T(d.botSay.teamId)?.name || 'Bot')} sagt</small><b>${esc(d.botSay.text)}</b></div>` : ''}
      ${d.log.length ? `<div class="dlog">${d.log.slice(-5).map((l) => `<span class="${l.correct ? 'r' : 'w'}">${icon(l.correct ? 'check' : 'x')}${esc(T(l.teamId)?.name || '')}</span>`).join('')}</div>` : ''}`;
  }
  if (s.state === 'dvote') {
    return `<div class="banner"><small>${d.runoff ? 'Gleichstand' : 'Die Zeit ist um'}</small>${d.runoff ? 'Stichwahl' : 'Abstimmung'}</div>
      <div class="status-line">${d.runoff ? `Alle stimmen noch einmal ab: ${esc((d.cands || []).map((id) => T(id)?.name).filter(Boolean).join(' oder '))}?` : 'Wer hat die dümmste Antwort gegeben?'}</div>${d.runoff ? timerHtml() : ''}
      <div class="chips">${(d.voters || d.alive).filter(T).map((id) => { const t = T(id); const v = d.voted.includes(id); return `<span class="chip ${v ? '' : 'dim'}">${avatar(t)}${esc(t?.name)}${v ? icon('check') : ''}</span>`; }).join('')}</div>
      <div class="subtle">${d.voted.length} von ${(d.voters || d.alive).length} haben abgestimmt</div>${renderWrong(s, { edit: host })}`;
  }
  if (s.state === 'dtie' || s.state === 'dresult') {
    const max = Math.max(1, ...Object.values(d.tally || {}));
    const bars = Object.entries(d.tally || {}).sort((a, b) => b[1] - a[1]).map(([id, n]) => { const t = T(id); return `<div class="vbar ${d.loser === id ? 'lose' : ''}" style="--c:${t?.color}"><span class="vn">${esc(t?.name)}</span><span class="vt"><span style="width:${(n / max) * 100}%"></span></span><span class="vc">${n}</span></div>`; }).join('');
    if (s.state === 'dtie') return `<div class="banner"><small>Stichwahl</small>Wieder Gleichstand</div>${bars ? `<div class="vbars">${bars}</div>` : ''}<div class="status-line">${host ? 'Du entscheidest, wer ein Leben verliert' : 'Der Gamemaster entscheidet'}</div>${renderWrong(s)}`;
    const t = T(d.loser); const gone = (d.lives[d.loser] ?? 0) === 0;
    return `${bars ? `<div class="vbars">${bars}</div>` : ''}<div class="banner"><small>${gone ? 'Keine Leben mehr' : 'Verliert ein Leben'}</small>${esc(t?.name || '')}${gone ? ' fliegt' : ''}</div>${renderWrong(s)}`;
  }
  return '';
}

// ---------- Die große Fragen-/Antwort-Ansicht (Anzeige + Gamemaster) ----------
function renderStage(s, { host = false, peek = false } = {}) {
  if (s.state === 'end') {
    let h = renderEndStage(s, 'Spielbrett');
    if (s.summary) {
      const rows = [...s.summary].sort((a, b) => b.total - a.total);
      h += `<table class="summary"><tr><th>#</th><th>Team</th><th>Vor dem Finale</th><th>Einsatz</th><th>Finale</th><th>Gesamt</th></tr>${rows.map((r, i) => {
        const t = teamById(s, r.teamId);
        return `<tr><td>${i + 1}</td><td><span class="row" style="gap:8px">${tName(t)}</span></td><td>${r.before}</td><td>${r.wager}</td><td class="${r.delta > 0 ? 'plus' : r.delta < 0 ? 'minus' : ''}">${r.delta > 0 ? '+' : ''}${r.delta}</td><td><b>${r.total}</b></td></tr>`;
      }).join('')}</table>`;
    }
    return h;
  }
  const isFinal = s.state.startsWith('final');
  const Q = isFinal ? s.final : s.current;
  if (!Q) return '';
  const revealed = s.state === 'answer' || s.state === 'finalAnswer';
  let h = '';

  // Kopfleiste: "Kategorie für 200"
  const finName = s.finalKind === 'mid' ? 'Zwischen-Finale' : 'Finale';
  if (isFinal) h += `<div class="qhead">${icon('flag')}<span>${finName} <span class="for">·</span> ${esc(Q.category)}</span></div>`;
  else h += `<div class="qhead">${icon(Q.dailyDouble ? 'star' : 'circle-help')}<span>${esc(Q.category)} <span class="for">für</span> <b>${Q.points ?? '?'}</b></span>${Q.dailyDouble ? '<span class="tagdd">Daily Double</span>' : ''}</div>`;

  // Einsatz-Phasen
  if (s.state === 'wager') {
    const t = teamById(s, s.dd?.teamId);
    return h + `<div class="banner"><small>Sonderfeld</small>Daily Double</div><div class="status-line">${teamChip(t)} setzt Punkte · maximal ${s.dd?.max}</div>`;
  }
  if (s.state === 'finalWager') {
    return h + `<div class="banner"><small>${s.finalKind === 'mid' ? 'Vor Runde 2' : 'Letzte Runde'}</small>${finName}</div><div class="status-line">Alle Teams setzen ihre Punkte</div>
      <div class="chips">${s.teams.map((t) => `<span class="chip ${Q.wagers[t.id] != null ? '' : 'dim'}" style="--c:${t.color}">${avatar(t)}${esc(t.name)}${Q.wagers[t.id] != null ? (host ? `<span class="cv">${Q.wagers[t.id]}</span>` : icon('check')) : ''}</span>`).join('')}</div>`;
  }

  const isImg = Q.media && !/youtu|\.(mp3|wav|ogg|m4a|mp4|webm|mov)(\?|$)/i.test(Q.media);
  h += isImg ? `<div class="qmain side"><div class="q">${esc(Q.question)}</div>${mediaHtml(Q.media)}</div>` : `${mediaHtml(Q.media)}<div class="q">${esc(Q.question)}</div>`;

  // Multiple Choice
  if (Q.options) {
    h += `<div class="opts">${Q.options.map((o, i) => {
      const pickers = revealed ? (Q.answers || s.answers || []).filter((a) => a.choice === i) : [];
      const cls = revealed ? (i === Q.correct ? 'right' : 'wrong') : host && peek && i === Q.correct ? 'peek' : '';
      return `<div class="opt ${cls}"><b>${LETTERS[i]}</b><span>${esc(o)}</span>${pickers.length ? `<span class="dots">${pickers.map((a) => `<span class="dot" style="--c:${a.color}" title="${esc(a.team)}"></span>`).join('')}</span>` : ''}</div>`;
    }).join('')}</div>`;
  }

  // Antwort
  if (revealed) h += `<div class="a">${esc(Q.answer)}</div>`;
  else if (host) h += hostAnswer(Q.answer, peek, 'Nur für dich');

  // Buzzer
  if (s.state === 'question' && s.settings.mode === 'buzzer' && !s.dd) {
    const w = s.buzz.winner;
    if (w) { const t = teamById(s, w.teamId), bz = (t?.members || []).find((m) => m.id === w.playerId)?.pvl?.bz || (s.settings.solo ? t?.pvl?.bz : ''); h += `<div class="buzzed ${bz ? 'bzs bzs-' + bz : ''}">${avatar(t, 'lg')}<span>${esc(w.name)}</span>${s.settings.solo ? '' : `<span class="who-team">${esc(t?.name)}</span>`}</div>`; }
    else if (s.buzz.open) h += `<div class="status-line"><span class="live"></span>Buzzer offen</div>`;
    else if (s.timerKind === 'read') h += `<div class="status-line" style="opacity:.7">Buzzer öffnen gleich</div>`;
    if (s.buzz.queue?.length) h += `<div class="queue">Danach: ${s.buzz.queue.map((b, i) => teamChip(teamById(s, b.teamId), `<span class="cv">${esc(b.name)}</span>`)).join(' ')}</div>`;
  }
  if (s.state === 'question' && s.dd) { const t = teamById(s, s.dd.teamId); h += `<div class="buzzed">${avatar(t, 'lg')}<span>${esc(t?.name)}</span><span class="who-team">Einsatz ${s.dd.wager}</span></div>`; }

  // Antworten der Teams (Modus "alle" und Finale)
  const answers = isFinal ? Q.answers : s.answers;
  const collect = isFinal || (s.settings.mode === 'all' && !s.dd);
  if (collect && !revealed && s.settings.mode !== 'classic') {
    h += `<div class="chips">${s.teams.map((t) => { const a = answers.find((x) => x.teamId === t.id);
      return `<span class="chip ${a ? '' : 'dim'}">${avatar(t)}${esc(t.name)}${a ? (host && a.text != null ? `<span class="cv">${esc(a.text)}</span>` : host && a.choice != null ? `<span class="cv">${LETTERS[a.choice]}</span>` : icon('check')) : ''}</span>`; }).join('')}</div>`;
  }
  if (collect && revealed && answers.length && !Q.options) {
    h += `<div class="answers">${answers.map((a) => { const aw = s.awards?.[a.teamId];
      const t = teamById(s, a.teamId);
      return `<div class="ans ${aw ? (aw.val > 0 ? 'right' : 'wrong') : ''}"><span class="who">${avatar(t)}${esc(a.team)}</span><span class="txt">${esc(a.text)}</span>${isFinal ? `<span class="wg">${Q.wagers[a.teamId] ?? 0}</span>` : ''}<span class="verdict">${icon(aw?.val > 0 ? 'check' : 'x')}</span></div>`; }).join('')}</div>`;
  }
  if (isFinal && revealed && Q.options) {
    h += `<div class="chips">${s.teams.map((t) => teamChip(t, `<span class="cv">Einsatz ${Q.wagers[t.id] ?? 0}</span>`)).join('')}</div>`;
  }

  h += timerHtml();
  return h;
}

// ---------- Klick-Effekte (Splitter + Ring an der Klickstelle, Knopf federt) ----------
const FX_REDUCED = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const FX_SEL = 'button:not(:disabled), .btn, .qcard, .hero-stat, [data-vote], .board .cell.clickable';
let fxLayer = null;
function clickBurst(x, y, strong = false) {
  if (FX_REDUCED) return;
  if (!fxLayer || !fxLayer.isConnected) { fxLayer = document.createElement('div'); fxLayer.className = 'fx-layer'; document.body.appendChild(fxLayer); }
  const colors = ['var(--accent)', '#3346f0', '#ffffff'];
  const n = strong ? 14 : 8;
  const ring = document.createElement('i'); ring.className = 'fx-ring'; ring.style.left = x + 'px'; ring.style.top = y + 'px';
  fxLayer.appendChild(ring);
  const made = [ring];
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const d = (strong ? 70 : 42) + Math.random() * (strong ? 70 : 34);
    const el = document.createElement('i'); el.className = 'fx-shard';
    el.style.cssText = `left:${x}px;top:${y}px;--c:${colors[i % 3]};--r:${Math.round((a * 180) / Math.PI)}deg;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
    fxLayer.appendChild(el); made.push(el);
  }
  setTimeout(() => made.forEach((e) => e.remove()), 600);
}
document.addEventListener('pointerdown', (e) => {
  const t = e.target.closest?.(FX_SEL);
  if (!t || e.button > 0) return;
  clickBurst(e.clientX, e.clientY, t.classList.contains('primary') || t.classList.contains('lg'));
  // Federn nur bei normalen Knöpfen – nicht beim runden Buzzer, Antworten oder Brett-Feldern
  if (!FX_REDUCED && t.matches('button, .btn') && !t.matches('#buzzer, .opt, .cell')) { t.classList.remove('fx-punch'); void t.offsetWidth; t.classList.add('fx-punch'); }
}, { passive: true });
document.addEventListener('animationend', (e) => { if (e.animationName === 'fx-punch') e.target.classList.remove('fx-punch'); });

// ---------- Seitenwechsel mit schrägem Wisch ----------
// Vorschau-Töne (Startseite „Eigene Sounds“, Song-Editor …) sofort stoppen – bei neuer Vorschau oder Seitenwechsel.
// Eingebaute Effekte laufen dafür über einen eigenen Audio-Kanal (prevCtx), damit Spiel-Töne nicht betroffen sind.
let prevCtx = null, prevMusicT = null;
const previewStops = new Set();
function stopPreviews() {
  for (const a of Object.values(sndEls)) { try { a.pause(); } catch {} }
  if (prevCtx) { try { prevCtx.close(); } catch {} prevCtx = null; }
  if (prevMusicT) { clearTimeout(prevMusicT); prevMusicT = null; music(false); }
  previewStops.forEach((f) => { try { f(); } catch {} });
}
// einen Ton als Vorschau abspielen (stoppt die vorige)
function previewSound(k) {
  stopPreviews();
  if (k === 'think') { music(true); prevMusicT = setTimeout(() => { prevMusicT = null; music(false); }, 6000); return; }
  if (playCustom(k)) return;
  const keep = actx; actx = prevCtx = new (window.AudioContext || window.webkitAudioContext)();
  try { (sfx[k] || sounds[k])?.(); } finally { actx = keep; }
}
function wipe(fn) {
  stopPreviews();
  if (FX_REDUCED) return fn();
  const w = document.createElement('div'); w.className = 'wipe'; w.innerHTML = '<i></i><i></i><i></i>';
  document.body.appendChild(w);
  setTimeout(() => { try { fn(); } finally { setTimeout(() => w.remove(), 420); } }, 330);
}

// ---------- Ingame-Chat ----------
function chatLines(s, list, { fresh, del } = {}) {
  return list.map((m) => {
    const t = m.by === 'host' ? null : teamById(s, m.teamId);
    return `<div class="cmsg ${m.by}${m.ans ? ' ans' : ''} ${fresh?.has(m.id) ? 'new' : ''}" style="--c:${t?.color || 'var(--accent)'}"><b>${m.by === 'host' ? icon('crown') + 'Gamemaster' : esc(m.name)}${m.ans ? `<em class="anstag">${icon('message-square')}Antwort</em>` : ''}</b><span>${esc(m.text)}</span>${del ? `<button class="ghost cdel" data-cdel="${esc(m.id)}" title="Nachricht löschen">${icon('x')}</button>` : ''}</div>`;
  }).join('');
}

// ---------- Kein Scrollen: Inhalt bei Bedarf so weit verkleinern, dass er ins Fenster passt ----------
// Wird direkt und kurz danach noch einmal aufgerufen (Schriften/Bilder können später fertig sein)
const fitMemo = {};
// 4 Hints: Hinweistext je Karte so groß wie möglich, ohne Wörter zu trennen – erst wenn selbst die kleinste Schrift nicht reicht, darf mitten im Wort umgebrochen werden
function fitHintText(root = document) {
  root.querySelectorAll('.r-hint .r-ht, .r-mini .r-ht').forEach((el) => {
    const box = el.parentElement; if (!box || !box.clientWidth) return;
    const key = `${box.clientWidth}x${box.clientHeight}|${el.textContent}`; if (el.dataset.fk === key) return; // schon passend
    el.style.fontSize = ''; el.classList.remove('r-ht-break');
    let fs = parseFloat(getComputedStyle(el).fontSize); const min = 9;
    const bad = () => el.scrollWidth > el.clientWidth + 1 || box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1;
    while (bad() && fs > min) { fs = Math.max(min, fs * 0.92); el.style.fontSize = fs + 'px'; }
    if (bad()) el.classList.add('r-ht-break');
    el.dataset.fk = key;
  });
}
if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
  let t = 0; const run = () => { t = 0; try { fitHintText(); } catch {} };
  const mo = new MutationObserver((ms) => { if (!t && ms.some((m) => m.addedNodes.length)) t = requestAnimationFrame(run); });
  const go = () => document.body && mo.observe(document.body, { childList: true, subtree: true });
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  addEventListener('resize', () => { if (!t) t = requestAnimationFrame(run); });
  setInterval(() => { if (!t && document.querySelector('.r-ht')) run(); }, 700); // Karten, die erst sichtbar/größer werden
}
function fitInto(el, reserve = 0, min = 0.5, key = '') {
  if (!el) return;
  const start = key && fitMemo[key] ? fitMemo[key] : 1; // gleiche Phase: mit dem letzten Wert beginnen
  fitOnce(el, reserve, min, start);
  clearTimeout(fitInto._t);
  fitInto._t = setTimeout(() => { fitOnce(el, reserve, min, parseFloat(el.style.zoom) || start); if (key) fitMemo[key] = parseFloat(el.style.zoom) || 1; }, 160);
  if (key) fitMemo[key] = Math.min(start, parseFloat(el.style.zoom) || 1);
}
document.fonts?.ready.then(() => window.dispatchEvent(new Event('resize')));
function fitOnce(el, reserve, min, start = 1) {
  if (!el || !el.isConnected) return;
  let z = start;
  const setZ = (v) => { el.style.zoom = v < 1 ? v.toFixed(3) : ''; el.style.setProperty('--fz', v < 1 ? v.toFixed(3) : 1); };
  setZ(z);
  // nachmessen: Umbrüche ändern sich beim Verkleinern, daher bis zu 8 Durchgänge
  for (let i = 0; i < 8; i++) {
    const r = el.getBoundingClientRect();
    const avail = window.innerHeight - r.top - reserve;
    const over = document.documentElement.scrollHeight - window.innerHeight;
    if ((r.height <= avail && over <= 1) || avail < 120 || z <= min) break;
    z = Math.max(min, z * Math.min(avail / r.height, (window.innerHeight - 2) / (window.innerHeight + Math.max(over, 0))) * 0.99);
    setZ(z);
  }
}

// Lösung beim Gamemaster: sichtbar – oder versteckt und nur zu sehen, solange man draufdrückt
function hostAnswer(answer, peek, label) {
  if (peek) return `<div class="hostanswer">${icon('eye')}<small>${label}</small><b>${esc(answer)}</b></div>`;
  return `<button type="button" class="hostanswer hold" data-hold title="Gedrückt halten, um die Lösung kurz zu sehen">${icon('eye-off')}<small>Lösung versteckt – gedrückt halten</small><b class="ha">${esc(answer)}</b></button>`;
}

// ---------- Wer bin ich? ----------
const isW = (s) => s.settings?.mode === 'werbinich';
// Personen-Karten: role = host | player | board. Der Spieler sieht seine eigene Person nicht, die Anzeige gar keine.
function renderWCards(s, { role = 'board', peek = true, controls = false } = {}) {
  const w = s.w; if (!w) return '';
  const me = s.me?.teamId;
  return `<div class="wgrid">${w.order.map((id) => {
    const t = teamById(s, id); if (!t) return '';
    const g = w.guessed.find((x) => x.teamId === id) || ((w.gaveUp || []).includes(id) ? { gaveUp: true } : null);
    const turn = w.turn === id && s.state === 'wplay';
    const known = w.person[id];
    let who;
    if (role === 'player' && id === me && !g) who = '<span class="unk">???</span>';
    else if (!known) who = '<span class="unk">???</span>';
    else if (role === 'host' && !peek && !g && s.state !== 'end') who = `<button type="button" class="hold wp" data-hold title="Gedrückt halten"><small>versteckt</small><b class="ha">${esc(known)}</b></button>`;
    else who = esc(known);
    return `<div class="wcard ${turn ? 'turn' : ''} ${g ? 'done' : ''} ${id === me ? 'me' : ''}" style="--c:${t.color}">
      <div class="wtop">${avatar(t)}<b>${esc(t.name)}${id === me ? ' <small>(du)</small>' : ''}</b><span class="spacer"></span>${g?.gaveUp ? `<span class="wplace">${icon('eye')}aufgelöst</span>` : g ? `<span class="wplace">${icon('trophy')}${g.place}.</span>` : turn ? '<span class="wturn">dran</span>' : ''}</div>
      <div class="wwho">${who}</div>
      <div class="wfoot"><span>${w.asked[id] || 0} Frage${(w.asked[id] || 0) === 1 ? '' : 'n'}</span>${controls && !g && s.state === 'wplay' ? `<span class="spacer"></span>${!turn ? `<button class="ghost sm" data-wturn="${id}">${icon('arrow-right')}Dran</button>` : ''}<button class="ghost sm icon" data-wreroll="${id}" title="Andere Person geben">${icon('shuffle')}</button>` : ''}</div>
    </div>`;
  }).join('')}</div>`;
}
function renderWStage(s, { role = 'board', peek = true } = {}) {
  const w = s.w; if (!w) return '';
  if (s.state === 'end') {
    const done = w.guessed.map((x) => ({ t: teamById(s, x.teamId), note: `nach ${x.questions} Frage${x.questions === 1 ? '' : 'n'} erraten`, id: x.teamId })).filter((x) => x.t);
    const rest = w.order.filter((id) => !w.guessed.some((x) => x.teamId === id)).map((id) => ({ t: teamById(s, id), note: (w.gaveUp || []).includes(id) ? 'aufgelöst – nicht erraten' : 'nicht erraten', id })).filter((x) => x.t);
    const medal = ['gold', 'silver', 'bronze'];
    return `<div class="banner"><small>Wer bin ich?</small>Endstand</div><div class="ranking">${[...done, ...rest].map((r, i) => `<div class="rank-row ${i < done.length ? medal[i] || '' : ''}" style="--c:${r.t.color}"><div class="trophy">${i < done.length && i < 3 ? icon('trophy') : `<span>${i < done.length ? i + 1 : '–'}</span>`}</div>${avatar(r.t, 'lg')}<div class="rank-name"><b>${esc(r.t.name)}</b><small>${r.note}</small></div><div class="rank-score"><small>war</small>${esc(w.person[r.id] || '?')}</div></div>`).join('')}</div>`;
  }
  const t = teamById(s, w.turn);
  const mine = role === 'player' && w.turn === s.me?.teamId;
  const rule = w.rule === 'eine' ? 'Eine Frage pro Zug' : 'Bei „Ja“ weiterfragen, bei „Nein“ ist der Nächste dran';
  return `${role === 'player' ? `<div class="qhead">${icon('circle-help')}<span>Wer bin ich? <span class="for">·</span> ${w.guessed.length} von ${w.order.length} erraten</span></div>` : ''}
    ${t ? `<div class="dturn"><span class="eyebrow">${mine ? 'Du bist dran' : 'Dran ist'}</span><div class="buzzed" style="--c:${t.color}">${avatar(t, 'lg')}<span>${esc(t.name)}</span></div>
      <div class="status-line">${mine ? 'Stell eine Ja/Nein-Frage über dich' : `Frage ${(w.asked[t.id] || 0) + 1}`} · ${rule}</div>
      ${role === 'host' ? wLogHtml(w.log?.[t.id]) : ''}
      ${role === 'host' && w.person[t.id] ? hostAnswer(w.person[t.id], peek, 'Ist') : ''}</div>` : ''}`;
}

// Bisherige Fragen in Stichwörtern mit Ja/Nein
function wLogHtml(log, { max = 14 } = {}) {
  if (!log?.length) return '';
  const from = Math.max(0, log.length - max);
  return `<div class="wlog">${from ? `<span class="wl more">+${from}</span>` : ''}${log.slice(from).map((x, i) => `<span class="wl ${x.a ? 'yes' : 'no'}">${icon(x.a ? 'check' : 'x')}${esc(x.n || `Frage ${from + i + 1}`)}</span>`).join('')}</div>`;
}

// ---------- 4 Hints & Wer checkt's am schnellsten? ----------
const isR = (s) => ['hints', 'speed', 'puzzle'].includes(s.settings?.mode);
// Bilder-Puzzle: feste, zufällig wirkende Reihenfolge der Kacheln je Runde (gleich beim Erzeugen der Stufen und in der Gamemaster-Vorschau)
function pzOrder(n, seed) {
  let a = (seed * 2654435761) >>> 0; const rnd = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const o = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o;
}
let rClock = null; // { elapsed, running, recv, dur, kind }
// Design + Spielart als Attribute am <html> (Show-Design: theme-show.css, Farbstimmung je Spielart über data-mode)
function applyDesign(s) {
  const h = document.documentElement;
  if (s?.theme) applyTheme(s.theme);
  if (s?.design && h.dataset.design !== s.design) { h.dataset.design = s.design; try { localStorage.setItem('qp-design', s.design); } catch {} }
  if (s === null || s?.settings || s?.night) {
    const m = s?.night && ['nlobby', 'nshow', 'nfinal', 'nguess', 'nchal'].includes(s.state) ? 'night' : s?.settings?.mode || '';
    if (h.dataset.mode !== m) h.dataset.mode = m;
  }
}
try { const d = localStorage.getItem('qp-design'); if (d) document.documentElement.dataset.design = d; } catch {}
// Eigener Look (Halloween, Weihnachten …, eigene Akzentfarbe, eigenes Hintergrundbild)
const QD_LOGOS = ['weihnachten', 'silvester', 'fasching', 'ostern', 'sommer', 'halloween', 'geburtstag', 'finale', 'jubilaeum'];
function applyTheme(t) {
  const h = document.documentElement, key = JSON.stringify(t);
  if (h.dataset.themeKey === key) return; h.dataset.themeKey = key;
  if (t.preset && t.preset !== 'none') h.dataset.theme = t.preset; else delete h.dataset.theme;
  const ac = t.accent && /^#[0-9a-f]{6}$/i.test(t.accent) ? t.accent : '';
  if (ac) {
    const n = parseInt(ac.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, light = (r * 299 + g * 587 + b * 114) / 1000 > 140;
    const dark = '#' + [r, g, b].map((x) => Math.round(x * 0.68).toString(16).padStart(2, '0')).join('');
    h.style.setProperty('--accent', ac, 'important'); h.style.setProperty('--accent-hi', ac, 'important'); h.style.setProperty('--accent-edge', dark, 'important'); h.style.setProperty('--accent-ink', light ? '#1b1500' : '#ffffff', 'important');
  } else for (const v of ['--accent', '--accent-hi', '--accent-edge', '--accent-ink']) h.style.removeProperty(v);
  if (t.bg) { h.dataset.bgimg = '1'; h.style.setProperty('--bgimg', `url("/api/bg?v=${t.bg}")`); } else { delete h.dataset.bgimg; h.style.removeProperty('--bgimg'); }
  // Weihnachten: Favicon mit Weihnachtsmütze
  try { const ico = document.querySelector('link[rel="icon"]'); if (ico) ico.href = t.preset && QD_LOGOS.includes(t.preset) ? 'app/winter/logo-' + t.preset + '.svg' : 'app/icon.svg'; } catch {}
  try { localStorage.setItem('qp-theme', key); } catch {}
}
try { const t = JSON.parse(localStorage.getItem('qp-theme') || 'null'); if (t) applyTheme(t); } catch {}
function rSync(s) { kSync(s); rClock = s?.r ? { elapsed: s.r.elapsed, running: s.r.running, recv: Date.now(), dur: s.r.dur, kind: s.r.kind } : null; }
const rNow = () => (rClock ? Math.min(rClock.dur, rClock.elapsed + (rClock.running ? Date.now() - rClock.recv : 0)) : 0);
function rPts(ms, kind = rClock?.kind, dur = rClock?.dur) {
  if (kind === 'hints') return 4 - Math.min(3, Math.floor(ms / 10000));
  const p = ms / dur; return p < 0.25 ? 5 : p < 0.5 ? 3 : p < 0.75 ? 2 : 1;
}
// Wer checkt's: Bild-Kasten. Gamemaster sieht das Original (mit CSS-Unschärfe), Anzeige/Spieler nur die
// vom Server freigegebene Unschärfe-Stufe (/rimg/pin/runde/stufe) – sonst könnte man das Bild per Rechtsklick scharf holen.
function rPicHtml(s, role, cls = 'r-pic') {
  const r = s.r, done = s.state === 'rshow' || s.state === 'end';
  const nogo = 'draggable="false" alt=""';
  let inner;
  if (role === 'host' && r.image && r.grid) { // Puzzle: Original + durchscheinende Kacheln, die noch zu sind
    const n = r.grid * r.grid, ord = pzOrder(n, r.idx + 1), rank = []; ord.forEach((t, i) => (rank[t] = i));
    inner = `<img class="r-bg" src="${esc(r.image)}" ${nogo}><div class="r-pz"><img src="${esc(r.image)}" ${nogo}>${done ? '' : `<div class="r-tiles" style="--g:${r.grid}" data-rtiles="${n}">${rank.map((k) => `<i data-k="${k}"></i>`).join('')}</div>`}</div>`;
  } else if (role === 'host' && r.image && (r.ready !== true || s.state === 'rready')) { // Gamemaster: bis die Stufen fertig sind (bzw. vor dem Start) Original mit Unschärfe, danach dieselben Stufen wie die Spieler
    const blur = done ? '' : 'data-rblur style="filter:blur(36px)"';
    inner = `<img class="r-bg" src="${esc(r.image)}" ${nogo}><img class="r-fg" src="${esc(r.image)}" ${nogo} ${blur}>`;
  } else if (!r.hasImg) inner = '<div class="r-q">?</div>';
  else if (s.state === 'rready') inner = `<div class="r-wait">${icon('image')}<small>Bild kommt gleich</small></div>`;
  else if (r.ready === 'err') inner = `<div class="r-wait">${icon('image')}<small>Bild lädt nicht</small></div>`;
  else if (!r.ready) inner = `<div class="r-wait">${icon('image')}<small>Bild wird vorbereitet …</small></div>`;
  else {
    const k = done ? r.frames : (rShown[`${s.pin}/${r.gid}/${r.idx}`] ?? 0);
    const at = `data-rframe="${s.pin}/${r.gid}/${r.idx}" data-rmax="${r.frames}" ${done ? 'data-rdone' : ''} data-k="${k}"`;
    inner = k < 0 ? '' : `<img class="r-bg" src="/rimg/${s.pin}/${r.gid}/${r.idx}/${k}" ${nogo} ${at}><img class="r-fg" src="/rimg/${s.pin}/${r.gid}/${r.idx}/${k}" ${nogo} ${at}>`;
  }
  return `<div class="${cls}" oncontextmenu="return false">${inner}`;
}
const rShown = {}; // höchste schon geladene Stufe je Runde (beim Neuzeichnen nie ein ungeladenes Bild einsetzen)
// aktuelle Stufe mit kleiner Verzögerung (der Server gibt sie erst frei, wenn sie dran ist)
const rFrameNow = (n) => Math.min(n, Math.floor((Math.max(0, rNow() - 300) / (rClock?.dur || 1)) * n));
const isImg = (x) => /^(https?:\/\/|data:image\/)/i.test(String(x || '').trim());
// Flaggen-Runden (4 Hints): besondere Hinweise, die der Editor automatisch erzeugt
//   farben:#000000,#dd0000 · kontinent:Europa · umriss:de · flagge:de
const OUTLINE_URL = (c) => `https://raw.githubusercontent.com/djaiss/mapsicon/master/all/${c}/vector.svg`;
const FLAG_URL = (c) => `https://flagcdn.com/w640/${c}.png`;
function hintHtml(h) {
  if (!h) return '<span class="r-dash">–</span>';
  const m = String(h).match(/^(farben|kontinent|umriss|flagge):(.+)$/);
  if (m) {
    const [, k, v] = m;
    if (k === 'farben') return `<span class="r-dots">${v.split(',').map((c) => `<i style="background:${/^#[0-9a-f]{3,8}$/i.test(c) ? c : '#888'}"></i>`).join('')}</span>`;
    if (k === 'kontinent') return `<span class="r-cont">${icon('globe')}<b>${esc(v)}</b></span>`;
    if (k === 'umriss') return `<img class="r-outline" src="${OUTLINE_URL(esc(v))}" alt="">`;
    if (k === 'flagge') return `<img class="r-flag" src="${FLAG_URL(esc(v))}" alt="">`;
  }
  return isImg(h) ? `<img src="${esc(h)}" alt="">` : `<span class="r-ht">${esc(h)}</span>`;
}
function rQueue(s) {
  const r = s.r;
  const rows = [...(r.winner ? [{ ...r.winner, now: true }] : []), ...r.queue];
  const out = s.teams.filter((t) => r.locked.some((pid) => t.members.some((m) => m.id === pid)));
  return `<div class="r-queue"><h4><span>Buzzer-Schlange</span><b>${rows.length}</b></h4>
    ${rows.length ? rows.map((q) => { const t = teamById(s, q.teamId);
      return `<div class="r-qrow ${q.now ? 'now' : ''}" style="--c:${t?.color}"><b>${esc(q.name)}</b><small>${r.kind !== 'hints' ? `bei ${q.pct} %` : `${q.pts} Pkt`}</small></div>`; }).join('')
      : '<div class="r-qempty">Noch niemand gebuzzert</div>'}
    ${out.map((t) => `<div class="r-qrow out" style="--c:${t.color}"><b>${esc(t.name)}</b><small>raus</small></div>`).join('')}</div>`;
}
// Bühne (Mitte) – für Anzeige, Gamemaster und Handy
function renderRStage(s, { role = 'board', peek = true } = {}) {
  const r = s.r; if (!r) return '';
  let mid = '';
  if (r.kind === 'hints') {
    mid = `<div class="r-hints">${[0, 1, 2, 3].map((i) => {
      const open = s.state !== 'rready' && i < r.shown;
      const hostSees = role === 'host' && !open && r.hints?.[i] != null;
      const isNext = s.state === 'rrun' && i === r.shown && !r.winner;
      return `<div class="r-hint ${open ? '' : 'closed'} ${isNext ? 'next' : ''}"><span class="r-hl">Hinweis ${i + 1}</span><span class="r-hp">${4 - i} Pkt</span>
        ${open ? hintHtml(r.hints[i]) : hostSees && peek ? `<div class="r-peek">${hintHtml(r.hints[i])}</div>` : '<div class="r-q">?</div>'}
        ${isNext ? `<span class="r-cap" data-rcount>${r.running ? '' : 'pausiert'}</span><i class="r-nbar" data-rnext></i>` : ''}</div>`;
    }).join('')}</div>`;
  } else {
    const marks = [['5 Pkt', 0], ['3 Pkt', 25], ['2 Pkt', 50], ['1 Pkt', 75]];
    mid = `<div class="r-picwrap">${rPicHtml(s, role)}
        <span class="r-rd">Runde ${r.idx + 1}</span><span class="r-pct" data-rpct></span></div>
      <div class="r-track"><i data-rbar></i></div><div class="r-marks">${marks.map(([t, x]) => `<span style="left:${x}%">${t}</span>`).join('')}</div></div>`;
  }
  const w = r.winner, wt = w && teamById(s, w.teamId);
  let circle;
  if (s.state === 'rshow' || s.state === 'end') circle = r.solved ? `<div class="r-bz win">${esc(r.solved.name)}<small>+${r.solved.pts} Pkt</small></div>` : '<div class="r-bz wait">Aufgelöst</div>';
  else if (w) circle = `<div class="r-bz win" style="--c:${wt?.color}">${esc(w.name)}<small>antwortet · ${w.pts} Pkt</small>${bzTimer(w)}</div>`;
  else if (s.state === 'rready') circle = '<div class="r-bz wait">Gleich<small>geht\'s los</small></div>';
  else circle = `<div class="r-bz">Buzz<small>jetzt <b data-rpts>${r.points}</b> Pkt</small></div>`;
  const solution = (s.state === 'rshow' || s.state === 'end') && r.answer ? `<div class="r-solution">${icon('check')}${esc(r.answer)}</div>`
    : role === 'host' && r.answer ? hostAnswer(r.answer, peek, 'Lösung') : '';
  const say = r.botSay ? `<div class="botsay">${icon('gamepad-2')}<small>${esc(r.botSay.name)} sagt</small><b>${esc(r.botSay.text)}</b></div>` : '';
  return `<div class="r-mid">${rQueue(s)}<div class="r-center">${mid}${solution || say ? `<div class="r-under">${solution}${say}</div>` : ''}</div>${circle}</div>`;
}
// 4 Hints: 10 Sekunden zum Antworten nach dem Buzzern (zählt in allen Ansichten mit)
const bzTimer = (w) => (w?.leftMs != null ? `<span class="bztimer" data-bzend="${Date.now() + w.leftMs}">${Math.ceil(w.leftMs / 1000)}</span>` : '');
setInterval(() => { for (const el of document.querySelectorAll('[data-bzend]')) { const l = Math.max(0, Math.ceil((Number(el.dataset.bzend) - Date.now()) / 1000)); el.textContent = l || 'Zeit!'; el.classList.toggle('low', l <= 3); } }, 250);
// ---------- Gemeinsamer Kopf aller Spiele: Logo links, Fortschritt als Segmente, rechts Zusatzinfo + Timer-Ring ----------
function progOf(s) {
  if (s.state === 'lobby') return null;
  if (s.night && ['nlobby', 'nshow', 'nguess', 'nfinal', 'nchal'].includes(s.state)) { const k = s.night.games?.length || 0; return k ? { cur: k, total: k, label: `${k} Spiel${k === 1 ? '' : 'e'} gespielt` } : null; }
  const P = (cur, total, label) => ({ cur: Math.min(cur, total), total, label });
  if (s.f) return P(s.f.r, s.f.rounds, `Runde ${s.f.r + 1} von ${s.f.rounds}`);
  if (s.k) { const done = s.k.rounds.flat().filter((m) => m.w && !m.bye).length, all = s.k.rounds[0].length * 2 - 1 - s.k.rounds[0].filter((m) => m.bye).length; return P(done, Math.max(1, all), `${kRoundName(s.k, s.k.cur?.r ?? s.k.rounds.length - 1)} · ${done} von ${all} Duellen`); }
  if (s.b) return P(s.b.r, s.b.rounds, `Durchgang ${s.b.r + 1} von ${s.b.rounds}`);
  if (s.i) return P(s.i.idx, s.i.n, `Fangfrage ${s.i.idx + 1} von ${s.i.n}`);
  if (s.h) return P(s.h.r, s.h.rounds, `${s.h.title} · Vergleich ${Math.min(s.h.i, s.h.n)} von ${s.h.n}`);
  if (s.s) return P(s.s.idx, s.s.total, `Song ${s.s.idx + 1} von ${s.s.total}`);
  if (s.m) return P(s.m.idx, s.m.total, `Frage ${s.m.idx + 1} von ${s.m.total}`);
  if (s.l) return P(s.l.idx, s.l.total, `Frage ${s.l.idx + 1} von ${s.l.total}`);
  if (s.t) return P(s.t.round, s.t.rounds, `Liste ${s.t.round + 1} von ${s.t.rounds}`);
  if (s.r) return P(s.r.idx, s.r.total, `Runde ${s.r.idx + 1} von ${s.r.total}`);
  if (s.d) { const out = s.teams.length - (s.d.alive?.length ?? s.teams.length); return P(out, s.teams.length, `Runde ${Math.max(1, s.d.round || 1)} · noch ${s.d.alive?.length ?? '?'} im Spiel`); }
  if (s.w) return P(s.w.guessed.length, s.w.order.length, `${s.w.guessed.length} von ${s.w.order.length} erraten`);
  if (s.board && ['classic', 'buzzer', 'all'].includes(s.settings?.mode)) {
    const all = s.board.flatMap((c) => c.cells).filter(Boolean), used = all.filter((c) => c.used).length;
    return P(used, all.length, `${s.rounds > 1 ? `Runde ${s.round} von ${s.rounds} · ` : ''}noch ${all.length - used} von ${all.length} Feldern`);
  }
  return null;
}
// Kopf für Spielbrett / Dümmste / Wer bin ich? (die anderen Spiele haben ihn in ihrer Bühne)
function modeTop(s) {
  if (!s || ['lobby', 'end'].includes(s.state)) return '';
  if (isD(s)) return frameTop(s, 'skull', 'Der Dümmste ', 'fliegt');
  if (isW(s)) return frameTop(s, 'circle-help', 'Wer bin ', 'ich?');
  if (['classic', 'buzzer', 'all'].includes(s.settings?.mode)) return frameTop(s, 'layout-grid', 'Spiel', 'brett', { chip: ftChip('Quiz', esc(s.title || '')) });
  return '';
}
function frameTop(s, ic, a, b, { chip = '' } = {}) {
  const p = progOf(s);
  const done = s.state === 'end' || /show|result|tend/.test(s.state || '');
  const segs = !p ? '' : p.total <= 16
    ? `<div class="ft-segs">${Array.from({ length: p.total }, (_, i) => `<i class="${i < p.cur || (i === p.cur && done) ? 'on' : i === p.cur ? 'now' : ''}"></i>`).join('')}</div>`
    : `<div class="ft-bar"><i style="width:${(((p.cur + (done ? 1 : 0.5)) / p.total) * 100).toFixed(1)}%"></i></div>`;
  return `<div class="r-top ft"><div class="r-logo"><span class="r-mk">${icon(ic)}</span><b>${a}<i>${b}</i></b></div>
    ${p ? `<div class="ft-prog"><small>${esc(p.label)}</small>${segs}</div>` : ''}<span class="ft-sp"></span>${chip}${ringHtml()}</div>`;
}
const ftChip = (k, v) => `<div class="r-chip"><small>${k}</small><b>${v}</b></div>`;
function renderRTop(s) {
  const r = s.r; if (!r) return '';
  return r.kind === 'hints' ? frameTop(s, 'flag', '4 ', 'Hints', { chip: r.topic ? ftChip('Thema', esc(r.topic)) : '' })
    : r.kind === 'puzzle' ? frameTop(s, 'layout-grid', 'Bilder-', 'Puzzle', { chip: r.topic ? ftChip('Thema', esc(r.topic)) : '' })
    : frameTop(s, 'zap', 'Wer checkt\'s ', 'am schnellsten?', { chip: r.topic ? ftChip('Thema', esc(r.topic)) : '' });
}
// Laufende Uhr: Balken, Prozent, Unschärfe, Countdown zum nächsten Hinweis, aktuelle Punkte
setInterval(() => {
  if (!rClock) return;
  const ms = rNow(), p = rClock.dur ? ms / rClock.dur : 0;
  document.querySelectorAll('[data-rbar]').forEach((el) => (el.style.width = (p * 100).toFixed(1) + '%'));
  document.querySelectorAll('[data-rpct]').forEach((el) => (el.textContent = Math.round(p * 100) + ' %'));
  document.querySelectorAll('[data-rframe]').forEach((el) => {
    const k = el.hasAttribute('data-rdone') ? Number(el.dataset.rmax) : rFrameNow(Number(el.dataset.rmax));
    if (k <= Number(el.dataset.k) || el.dataset.loading) return;
    el.dataset.loading = 1;
    const pre = new Image(); // erst laden, dann tauschen – kein Flackern; bei Fehler (zu früh) im nächsten Takt nochmal
    pre.onload = () => {
      delete el.dataset.loading;
      if (Number(el.dataset.k) >= k || !el.isConnected) return;
      const key = el.dataset.rframe; rShown[key] = Math.max(rShown[key] ?? 0, k);
      if (!el.classList.contains('r-fg')) { el.src = pre.src; el.dataset.k = k; return; }
      // Vordergrund: neue Stufe darüber einblenden, alte danach entfernen → fließend statt Sprung
      // Überblenden dauert so lange wie eine Stufe → das Bild wird durchgehend schärfer statt in Sprüngen
      const fade = Math.max(450, Math.min(2500, (rClock?.dur || 0) / Number(el.dataset.rmax || 30)));
      const nu = el.cloneNode(); nu.src = pre.src; nu.dataset.k = k; nu.style.opacity = '0'; nu.style.transition = `opacity ${Math.round(fade)}ms linear`;
      el.removeAttribute('data-rframe'); el.after(nu);
      requestAnimationFrame(() => requestAnimationFrame(() => (nu.style.opacity = '1')));
      setTimeout(() => el.remove(), fade + 80);
    };
    pre.onerror = () => delete el.dataset.loading;
    pre.src = `/rimg/${el.dataset.rframe}/${k}`;
  });
  document.querySelectorAll('[data-rtiles]').forEach((el) => { const open = Math.floor(p * Number(el.dataset.rtiles)); el.querySelectorAll('i').forEach((t) => t.classList.toggle('open', Number(t.dataset.k) < open)); });
  // Gamemaster: gleiche Unschärfe wie die Stufen der Spieler – relativ zur Bildgröße (36 px je 1000 px), sonst wirkt ein kleineres Bild unschärfer
  document.querySelectorAll('[data-rblur]').forEach((el) => { const sz = Math.max(el.clientWidth, el.clientHeight) || 1000; el.style.filter = `blur(${(36 * Math.pow(1 - p, 1.4) * sz / 1000).toFixed(1)}px) grayscale(${(0.7 * (1 - p)).toFixed(2)})`; });
  document.querySelectorAll('[data-rpts]').forEach((el) => (el.textContent = rPts(ms)));
  if (rClock.kind === 'hints') {
    const left = 10000 - (ms % 10000);
    document.querySelectorAll('[data-rcount]').forEach((el) => (el.textContent = rClock.running ? `in ${Math.ceil(left / 1000)} Sek.` : 'pausiert'));
  }
}, 100);

// ---------- Wer wird Millionär ----------
const isM = (s) => s.settings?.mode === 'wwm';
const M_JOKER = { fifty: { name: '50:50', icon: 'half' }, spy: { name: 'Spy', icon: 'eye' }, risk: { name: 'Risk', icon: 'flame' } };
const mJokerIcon = (k) => icon(M_JOKER[k].icon);
function renderMTop(s) {
  const m = s.m; if (!m) return '';
  return frameTop(s, 'trophy', 'Wer wird ', 'Millionär?', { chip: ftChip('Diese Frage', `${m.pts} Punkt${m.pts === 1 ? '' : 'e'}`) });
}
// Joker-Abzeichen: welcher Joker in dieser Frage von wem benutzt wird
function mJokerRow(s) {
  const j = s.m.joker;
  return `<div class="m-jokers">${Object.keys(M_JOKER).map((k) => {
    const on = j?.kind === k;
    return `<div class="m-joker ${on ? 'on' : j ? 'off' : ''}"><span class="mj-ic">${mJokerIcon(k)}</span><span class="mj-t"><b>${M_JOKER[k].name}</b><small>${on ? esc(j.name) : j ? '–' : 'frei'}</small></span></div>`;
  }).join('')}</div>`;
}
function renderMStage(s, { role = 'board', peek = true } = {}) {
  const m = s.m; if (!m) return '';
  const show = s.state === 'mshow';
  if (s.state === 'mwait' && role !== 'host') {
    return `<div class="m-stage">${mJokerRow(s)}<div class="m-q wait"><small>Frage ${m.idx + 1}</small><b>kommt gleich …</b><span class="m-pts">${m.pts} Punkt${m.pts === 1 ? '' : 'e'}${m.idx ? '' : ' · jede Frage bringt so viele Punkte, wie sie zählt'}</span></div></div>`;
  }
  const byOpt = [0, 1, 2, 3].map((i) => m.players.filter((p) => p.pick === i));
  const opts = m.options.map((o, i) => {
    const right = show && i === m.correct, wrong = show && i !== m.correct;
    const sol = !show && role === 'host' && peek && i === m.correct;
    const gone = m.removed?.includes(i) && role === 'host' && !show; // 50:50 gilt nur für einen Spieler – auf der Anzeige nicht streichen
    const who = byOpt[i].length && (show || role === 'host') ? `<span class="m-who">${byOpt[i].map((p) => `<i style="--c:${teamById(s, p.teamId)?.color}">${esc(p.name)}</i>`).join('')}</span>` : '';
    return `<div class="opt m-opt ${right ? 'right' : ''} ${wrong ? 'wrong' : ''} ${sol ? 'peek' : ''} ${gone ? 'gone' : ''}"><b>${LETTERS[i]}</b><span class="m-ot">${esc(o)}</span>${gone ? `<small class="m-50">50:50${m.joker?.name ? ' · ' + esc(m.joker.name) : ''}</small>` : ''}${who}</div>`;
  }).join('');
  const n = m.players.length;
  const status = show ? `<div class="r-solution">${icon('check')}${LETTERS[m.correct]}: ${esc(m.options[m.correct])}</div>`
    : s.state === 'mwait' ? `<div class="m-status">Noch verdeckt – „Frage zeigen“ blendet sie für alle ein</div>`
    : `<div class="m-status ${m.count >= n && n ? 'all' : ''}">${m.closed ? `${icon('lock')}Einloggen beendet · ` : ''}<b>${m.count}</b> von <b>${n}</b> eingeloggt</div>`;
  const hostSol = role === 'host' && !show ? hostAnswer(`${LETTERS[m.correct]}: ${m.options[m.correct]}`, peek, 'Richtige Antwort') : '';
  const stage = `<div class="m-stage">${mJokerRow(s)}<div class="m-q"><b>${esc(m.question)}</b></div><div class="opts m-opts">${opts}</div><div class="m-under">${status}${hostSol}</div></div>`;
  return role === 'player' ? stage : `<div class="m-grid">${stage}${mLadder(m, show)}</div>`;
}
// Punkteleiter wie im Fernsehen: Frage n = n Punkte, aktuelle gelb, geschaffte grün (max. 12 Stufen sichtbar)
function mLadder(m, show) {
  const N = m.total, from = Math.max(0, Math.min(m.idx - 5, N - 12)), to = Math.min(N, from + 12);
  const rows = [];
  for (let i = from; i < to; i++) rows.push(`<div class="${i < m.idx || (i === m.idx && show) ? 'done' : i === m.idx ? 'now' : ''}"><span>${i + 1}</span><b>${i + 1} Pkt.</b></div>`);
  return `<div class="m-ladder">${rows.reverse().join('')}</div>`;
}
// Spielerkarten: Haken = eingeloggt, Joker-Symbole (durchgestrichen = schon benutzt), nach der Auflösung +/- Punkte
function mCardExtra(s) {
  return (t) => {
    const p = s.m?.players.find((x) => x.teamId === t.id);
    if (!p) return '';
    const r = p.result;
    return `<div class="m-mark ${p.in ? 'in' : ''}">${p.in ? icon('check') : ''}</div>
      <div class="m-js">${Object.keys(M_JOKER).map((k) => `<span class="${p.used.includes(k) ? 'used' : ''} ${s.m.joker?.playerId === p.id && s.m.joker.kind === k ? 'now' : ''}" title="${M_JOKER[k].name}">${mJokerIcon(k)}</span>`).join('')}</div>
      ${r ? `<div class="m-delta ${r.delta > 0 ? 'plus' : r.delta < 0 ? 'minus' : ''}">${r.delta > 0 ? '+' : ''}${r.delta}</div>` : ''}`;
  };
}

// ---------- Mehr oder weniger ----------
const isH = (s) => s.settings?.mode === 'mehr';
const fmtNum2 = (v, plain) => nfmt(v, plain ? { useGrouping: false } : {}); // plain = Jahreszahlen ohne Tausenderpunkt
const hVal = (h, v) => `${h.ca ? 'ca. ' : ''}${fmtNum2(v, h.plain)}${h.unit ? ` <small>${esc(h.unit)}</small>` : ''}`;
function renderHTop(s) {
  const h = s.h; if (!h) return '';
  return frameTop(s, 'arrow-up-down', 'Mehr oder ', 'weniger?', { chip: h.rounds > 1 ? ftChip(`Liste ${h.r + 1} / ${h.rounds}`, esc(h.title)) : '' });
}
function renderHStage(s, { role = 'board', peek = true } = {}) {
  const h = s.h; if (!h) return '';
  const show = s.state === 'hshow';
  if (s.state === 'hready') return `<div class="m-q wait"><small>Liste ${h.r + 1}</small><b>${esc(h.title)}</b><span class="m-pts">Hat das Rechte ${esc(h.up.toLowerCase())} oder ${esc(h.down.toLowerCase())}${h.unit ? ` (${esc(h.unit)})` : ''}? Richtig = 1 Punkt, schnellster Richtiger +1</span></div>`;
  const card = (x, side) => {
    const open = x.value != null && (side === 'a' || show);
    const sol = side === 'b' && !show && role === 'host' && x.value != null;
    return `<div class="h-card ${side} ${show && side === 'b' ? 'reveal ' + h.dir : ''}">${x.image ? `<div class="h-img" style="background-image:url('${esc(x.image)}')"></div>` : ''}
      <div class="h-name">${esc(x.name)}</div>
      <div class="h-val">${open ? hVal(h, x.value) : sol ? hostAnswer(`${h.ca ? 'ca. ' : ''}${fmtNum2(x.value, h.plain)} ${h.unit}`, peek, 'Wert') : '<span class="h-q">?</span>'}</div>
      ${open && x.info ? `<div class="h-info">${esc(x.info)}</div>` : ''}</div>`;
  };
  const n = h.players.length;
  const ups = h.players.filter((p) => p.pick === 'up'), downs = h.players.filter((p) => p.pick === 'down');
  const who = (list) => (show || role === 'host') && list.length ? `<span class="m-who">${list.map((p) => `<i style="--c:${teamById(s, p.teamId)?.color}">${esc(p.name)}</i>`).join('')}</span>` : '';
  const mid = `<div class="h-mid"><div class="h-btn up ${show && (h.dir === 'up' || h.dir === 'same') ? 'right' : show ? 'wrong' : ''}">${icon('arrow-up')}<b>${esc(h.up)}</b>${who(ups)}</div>
    <span class="h-vs">VS</span>
    <div class="h-btn down ${show && (h.dir === 'down' || h.dir === 'same') ? 'right' : show ? 'wrong' : ''}">${icon('arrow-down')}<b>${esc(h.down)}</b>${who(downs)}</div></div>`;
  const status = show ? `<div class="r-solution">${icon(h.dir === 'down' ? 'arrow-down' : 'arrow-up')}${h.dir === 'same' ? 'Genau gleich viel – alle richtig!' : `${esc(h.dir === 'up' ? h.up : h.down)}!`}</div>`
    : `<div class="m-status ${h.count >= n && n ? 'all' : ''}"><b>${h.count}</b> von <b>${n}</b> eingeloggt</div>${timerHtml()}`;
  return `<div class="h-stage"><div class="h-cards">${card(h.a, 'a')}${mid}${card(h.b, 'b')}</div><div class="m-under">${status}</div></div>`;
}
function hCardExtra(s) {
  return (t) => {
    const p = s.h?.players.find((x) => x.teamId === t.id); if (!p) return '';
    const r = p.result;
    return `<div class="m-mark ${p.in ? 'in' : ''}">${p.in ? icon('check') : ''}</div>${p.streak >= 3 ? `<div class="h-streak">${icon('flame')}${p.streak}</div>` : ''}
      ${r ? `<div class="m-delta ${r.delta > 0 ? 'plus' : ''}">${r.delta > 0 ? '+' + r.delta : '0'}</div>` : ''}`;
  };
}

// ---------- Idiotentest ----------
// Fangfragen: A–D mit einer Falle oder Zahl (wie die Schätzfragen). Falle erst nach der Auflösung sichtbar (Gamemaster vorher).
const isI = (s) => s.settings?.mode === 'idiot';
const iNum = (v) => nfmt(v);
function renderITop(s) {
  const t = s.i; if (!t) return '';
  return frameTop(s, 'lightbulb', 'Idioten', 'test', { chip: ftChip('Frage', `${t.idx + 1} / ${t.n}`) });
}
function renderIStage(s, { role = 'board', peek = true } = {}) {
  const t = s.i; if (!t) return '';
  const show = s.state === 'ishow', n = t.players.length;
  if (s.state === 'iready' && role !== 'host') return `<div class="m-stage"><div class="m-q wait"><small>Fangfrage ${t.idx + 1}</small><b>kommt gleich …</b><span class="m-pts">Genau lesen! Eine Antwort ist eine Falle – wer reintappt, landet auf der Idioten-Liste. Nur ${t.dur} Sekunden.</span></div></div>`;
  const who = (list) => list.length && (show || role === 'host') ? `<span class="m-who">${list.map((p) => `<i style="--c:${teamById(s, p.teamId)?.color}">${esc(p.name)}</i>`).join('')}</span>` : '';
  let body;
  if (t.kind === 'num') {
    const guesses = t.players.filter((p) => p.pick != null);
    const sol = t.sol, list = show ? guesses.slice().sort((a, b) => Math.abs(a.pick - sol.value) - Math.abs(b.pick - sol.value)) : [];
    body = show ? `<div class="i-num"><div class="i-sol"><small>Richtig</small><b>${iNum(sol.value)}${t.unit ? ` <em>${esc(t.unit)}</em>` : ''}</b></div>${sol.trapValue != null ? `<div class="i-sol trap"><small>${icon('triangle-alert')}Falle</small><b>${iNum(sol.trapValue)}</b></div>` : ''}</div>
      <div class="i-guesses">${list.map((p) => `<span class="${p.res?.trap ? 'trap' : p.res?.ok ? 'ok' : ''}"><i style="--c:${teamById(s, p.teamId)?.color}">${esc(p.name)}</i><b>${iNum(p.pick)}</b>${p.res?.pts ? `<em>+${p.res.pts}</em>` : ''}</span>`).join('') || '<span class="muted">Niemand hat getippt</span>'}</div>`
      : `<div class="i-num"><div class="i-sol ask"><small>Zahl eintippen${t.unit ? ` (${esc(t.unit)})` : ''}</small><b>?</b></div></div>${role === 'host' && guesses.length ? `<div class="i-guesses">${guesses.map((p) => `<span><i style="--c:${teamById(s, p.teamId)?.color}">${esc(p.name)}</i><b>${iNum(p.pick)}</b></span>`).join('')}</div>` : ''}`;
  } else {
    const byOpt = [0, 1, 2, 3].map((i) => t.players.filter((p) => p.pick === i));
    body = `<div class="opts m-opts">${t.options.map((o, i) => {
      const right = show && i === t.sol.correct, trap = show && i === t.sol.trap, wrong = show && !right && !trap;
      const hp = !show && role === 'host' && peek && t.sol ? (i === t.sol.correct ? 'peek' : i === t.sol.trap ? 'peektrap' : '') : '';
      return `<div class="opt m-opt ${right ? 'right' : ''} ${trap ? 'trap' : ''} ${wrong ? 'wrong' : ''} ${hp}"><b>${LETTERS[i]}</b><span class="m-ot">${esc(o)}</span>${trap ? `<small class="i-traptag">${icon('triangle-alert')}Falle</small>` : ''}${who(byOpt[i])}</div>`;
    }).join('')}</div>`;
  }
  const fellN = show ? t.players.filter((p) => p.res?.trap).length : 0;
  const status = show ? `<div class="r-solution ${fellN ? 'i-fell' : t.count ? '' : 'i-none'}">${icon(fellN ? 'triangle-alert' : t.count ? 'check' : 'timer-off')}${fellN ? `${fellN} in die Falle getappt!` : t.count ? 'Niemand ist reingefallen' : 'Keiner hat getippt'}${t.info ? `<small>${esc(t.info)}</small>` : ''}</div>`
    : s.state === 'iready' ? `<div class="m-status">Noch verdeckt – mit „Frage zeigen“ läuft die Zeit (${t.dur} s)</div>`
    : `<div class="m-status ${t.count >= n && n ? 'all' : ''}"><b>${t.count}</b> von <b>${n}</b> eingeloggt</div>${timerHtml()}`;
  const hostSol = role === 'host' && !show && t.sol ? hostAnswer(t.kind === 'num' ? `${iNum(t.sol.value)} ${t.unit}${t.sol.trapValue != null ? ` · Falle: ${iNum(t.sol.trapValue)}` : ''}` : `${LETTERS[t.sol.correct]}: ${t.options[t.sol.correct]} · Falle: ${LETTERS[t.sol.trap]}`, peek, 'Lösung') : '';
  return `<div class="m-stage i-stage"><div class="m-q"><b>${esc(t.question || '')}</b></div>${body}<div class="m-under">${status}${hostSol}</div></div>`;
}
// Spielerkarten: Haken = eingeloggt, danach Punkte; Warndreieck-Zähler = so oft in die Falle getappt
function iCardExtra(s) {
  return (tm) => {
    const p = s.i?.players.find((x) => x.teamId === tm.id); if (!p) return '';
    const r = p.res;
    return `<div class="m-mark ${p.in ? 'in' : ''}">${p.in ? icon('check') : ''}</div>${p.idiot ? `<div class="i-idiot" title="So oft in die Falle getappt">${icon('triangle-alert')}${p.idiot}</div>` : ''}
      ${r ? `<div class="m-delta ${r.pts > 0 ? 'plus' : ''}">${r.pts > 0 ? '+' + r.pts : r.trap ? 'Falle' : '0'}</div>` : ''}`;
  };
}
// Endstand-Zusatz: Idiot des Spiels
function iIdiotHtml(t) {
  const x = t?.idiot;
  return `<div class="i-idiotbox">${icon('triangle-alert')}<div><small>Idiot des Spiels</small><b>${x ? esc(x.names.join(', ')) : 'Niemand!'}</b><span>${x ? `${x.n}× in die Falle getappt` : 'Keiner ist in eine Falle getappt – stark.'}</span></div></div>`;
}

// ---------- Stadt-Land-Fluss ----------
const isF = (s) => s.settings?.mode === 'slf';
function renderFTop(s) {
  const f = s.f; if (!f) return '';
  return frameTop(s, 'globe', 'Stadt-Land-', 'Fluss', { chip: ftChip('Kategorien', f.cats.length) });
}
// Tabelle zum Prüfen/Werten: Zeilen = Spieler, Spalten = Kategorien. Gamemaster klickt eine Antwort an = gilt / gilt nicht.
function fTable(s, { role = 'board' } = {}) {
  const f = s.f, host = role === 'host', show = s.state === 'fshow' || s.state === 'end';
  const cell = (p, a, i) => {
    if (!a.t) return `<td class="f-c empty">–</td>`;
    const why = a.ok ? '' : a.auto === 'letter' ? `title="Fängt nicht mit ${esc(f.letter)} an"` : '';
    return `<td class="f-c ${a.ok ? 'ok' : 'bad'} ${a.chal ? 'chal' : ''} ${host && !show ? 'tog' : ''}" ${host && !show ? `data-ftog="${p.id}:${i}"` : ''} ${why}>
      <span class="f-t">${esc(a.t)}</span>${a.chal && !show ? `<span class="f-ch" title="Einspruch">${icon('hand')}${a.chal}</span>` : ''}${show && a.pts != null ? `<b class="f-p p${a.pts}">${a.pts}</b>` : ''}</td>`;
  };
  return `<div class="f-wrap"><table class="f-table"><thead><tr><th class="f-l">${esc(f.letter || '')}</th>${f.cats.map((c) => `<th>${esc(c)}</th>`).join('')}${show ? '<th class="f-s">Runde</th>' : ''}</tr></thead>
    <tbody>${f.players.map((p) => `<tr style="--c:${teamById(s, p.teamId)?.color}"><th class="f-n">${esc(p.name)}</th>${(p.ans || []).map((a, i) => cell(p, a, i)).join('')}${show ? `<td class="f-s">+${p.sum ?? 0}</td>` : ''}</tr>`).join('')}</tbody></table></div>`;
}
// Glücksrad: alle Geräte rechnen den gerade sichtbaren Buchstaben aus derselben Startzeit
let FSPIN = null;
function fSpinSync(s) {
  const sp = s?.f?.spin; if (!sp) { FSPIN = null; return; }
  const key = `${s.pin}:${s.f.r}`;
  if (FSPIN?.key !== key) FSPIN = { key, t0: Date.now() - sp.since, step: sp.step, pool: sp.pool };
}
const fSpinIdx = () => (FSPIN ? Math.floor((Date.now() - FSPIN.t0) / FSPIN.step) : 0);
setInterval(() => {
  if (!FSPIN) return; const n = FSPIN.pool.length, i = fSpinIdx(), at = (k) => FSPIN.pool[(((i + k) % n) + n) % n];
  document.querySelectorAll('[data-fspin]').forEach((el) => { const L = at(Number(el.dataset.fspin) || 0); if (el.textContent !== L) el.textContent = L; });
}, 30);
function renderFStage(s, { role = 'board' } = {}) {
  const f = s.f; if (!f) return '';
  fSpinSync(s);
  const chips = `<div class="f-cats">${f.cats.map((c) => `<span>${esc(c)}</span>`).join('')}</div>`;
  if (s.state === 'fspin') return `<div class="f-play"><div class="f-slot"><div class="f-gh" data-fspin="-1"></div><div class="f-letter spin" data-fspin="0">${esc(f.spin.pool[0])}</div><div class="f-gh" data-fspin="1"></div></div><div class="f-side"><div class="f-spinby">${icon('hand')}<b>${esc(f.spin.byName)}</b> stoppt den Buchstaben …</div>${chips}</div></div>`;
  if (s.state === 'fready') return `<div class="m-q wait"><small>Runde ${f.r + 1}</small><b>Gleich wird gedreht</b>${chips}<span class="m-pts">Allein in der Kategorie = 20 · eigene Antwort = 10 · gleiche Antwort wie jemand anders = 5</span></div>`;
  if (s.state === 'fplay') {
    const n = f.cats.length;
    return `<div class="f-play"><div class="f-slot"><div class="f-letter">${esc(f.letter)}</div></div><div class="f-side">${f.catN ? '' : chips}
      ${f.stopBy ? `<div class="f-stop">${icon('hand')}<b>${esc(f.stopBy)}</b> hat Stopp gerufen – noch ${f.grace} Sekunden!</div>` : ''}
      ${f.catN ? `<div class="f-ccards">${f.cats.map((c, i) => `<div class="f-cc"><small>Kategorie ${i + 1}</small><b>${esc(c)}</b><span>${f.catN[i]}/${f.players.length}</span><div class="f-bar">${f.players.map((_, k) => `<i class="${k < f.catN[i] ? 'on' : ''}"></i>`).join('')}</div></div>`).join('')}</div>` : ''}
      <div class="f-prog">${f.players.map((p) => `<div class="f-pr ${p.filled >= n ? 'full' : ''}" style="--c:${teamById(s, p.teamId)?.color}"><span>${esc(p.name)}</span><i style="--w:${Math.round((p.filled / n) * 100)}%"></i><small>${p.filled}/${n}</small></div>`).join('')}</div>
      ${timerHtml()}</div></div>`;
  }
  const head = s.state === 'fcheck' ? `<div class="f-head">${icon('list-checks')}Prüfen${role === 'host' ? ' – klick eine Antwort an, wenn sie (nicht) gilt' : ' – Einspruch geht am Handy, der Gamemaster entscheidet'}</div>`
    : `<div class="f-head ok">${icon('trophy')}Punkte für Runde ${f.r + 1}</div>`;
  return `<div class="f-check">${head}${fTable(s, { role })}</div>`;
}
function fCardExtra(s) {
  return (t) => {
    const p = s.f?.players.find((x) => x.teamId === t.id); if (!p) return '';
    if (s.state === 'fplay') return `<div class="m-mark ${p.filled >= s.f.cats.length ? 'in' : ''}">${p.filled >= s.f.cats.length ? icon('check') : ''}</div>`;
    return s.state === 'fshow' ? `<div class="m-delta ${p.sum > 0 ? 'plus' : ''}">+${p.sum || 0}</div>` : '';
  };
}

// ---------- Quiznacht ----------
const NIGHT_TYPES = { mehr: ['Mehr oder weniger', 'arrow-up-down'], board: ['Spielbrett', 'layout-grid'], dumm: ['Der Dümmste fliegt', 'skull'], wer: ['Wer bin ich?', 'circle-help'], hints: ['4 Hints', 'flag'], speed: ['Wer checkt\'s am schnellsten?', 'zap'], puzzle: ['Bilder-Puzzle', 'layout-grid'], blitz: ['Blitzrunde', 'zap'], idiot: ['Idiotentest', 'lightbulb'], wwm: ['Wer wird Millionär?', 'trophy'], wlam: ['WLAM', 'eye-off'], top: ['Top 100', 'crown'], song: ['Song erraten', 'music'] , slf: ['Stadt-Land-Fluss', 'globe'] };
const N_JOKER = { double: ['Doppelt', 'star', 'Deine Punkte im nächsten Spiel zählen doppelt'], shield: ['Schutzschild', 'lock', 'Wirst du Letzter, bekommst du die Punkte vom Vorletzten'],
  duel: ['Duell', 'zap', 'Fordere jemanden heraus: Wer besser abschneidet, klaut dem anderen 3 Punkte'], bet: ['Wette', 'trophy', 'Tipp den Sieger des nächsten Spiels: richtig = +3'], wish: ['Wunschspiel', 'sparkles', 'Du bestimmst die nächste Spielart'] };
function nightPendingHtml(s) {
  const p = s.night.pending || [];
  if (!p.length) return '';
  return `<div class="npend"><small>Joker fürs nächste Spiel</small>${p.map((j) => `<span>${icon(N_JOKER[j.kind][1])}<b>${esc(j.name)}</b> ${j.kind === 'duel' ? `fordert <b>${esc(j.targetName)}</b> zum Duell` : j.kind === 'bet' ? `wettet auf <b>${esc(j.targetName)}</b>` : j.kind === 'wish' ? `wünscht sich <b>${esc(NIGHT_TYPES[j.type]?.[0] || '')}</b>` : N_JOKER[j.kind][0]}</span>`).join('')}</div>`;
}
const isNight = (s) => !!s?.night && ['nlobby', 'nshow', 'nfinal', 'nguess', 'nchal'].includes(s.state);
const fmtNum = (v, plain = false) => (plain ? String(Math.round(v * 100) / 100) : nfmt(v));
// Schätzfrage: Frage, wie viele getippt haben, nach dem Auflösen die Tipps sortiert nach Abstand
function renderGuess(s, { role = 'board' } = {}) {
  const gq = s.night.guess; if (!gq) return '';
  const n = s.night.standings.length, unit = gq.unit ? ` ${esc(gq.unit)}` : '';
  const list = gq.answers ? `<div class="glist">${gq.answers.map((a, i) => { const x = s.night.standings.find((y) => y.pid === a.pid); return `<div class="grow ${gq.winners?.some((w) => w.pid === a.pid) ? 'win' : ''}" style="--i:${i}">${x ? nAv(x) : ''}<b>${esc(a.name)}</b><span>${fmtNum(a.v, !gq.unit)}${unit}</span>${gq.revealed ? `<small>${a.diff === 0 ? 'exakt!' : `daneben: ${fmtNum(Math.round(a.diff * 100) / 100, !gq.unit)}`}</small>` : ''}</div>`; }).join('')}</div>` : '';
  return `<div class="guess">${role === 'player' ? '<div class="eyebrow">Schätzfrage · am nächsten dran = +3</div>' : frameTop(s, 'circle-help', 'Schätz', 'frage', { chip: ftChip('Am nächsten dran', '+3 Punkte') })}<div class="gq">${esc(gq.q)}</div>
    ${gq.revealed ? `<div class="r-solution">${icon('check')}${fmtNum(gq.a, !gq.unit)}${unit}</div>${gq.winners?.length ? `<div class="gwin">${icon('trophy')}${gq.winners.map((w) => esc(w.name)).join(', ')} +3</div>` : ''}`
      : `<div class="m-status ${gq.count >= n && n ? 'all' : ''}"><b>${gq.count}</b> von <b>${n}</b> getippt</div>${role === 'host' ? hostAnswer(`${fmtNum(gq.a, !gq.unit)}${gq.unit ? ' ' + gq.unit : ''}`, true, 'Lösung') : ''}`}
    ${role !== 'player' && (gq.revealed || role === 'host') ? list : ''}</div>`;
}
const nAv = (x, cls = '') => avatar({ name: x.name, color: x.color, av: x.av, pvl: x.pvl }, cls); // pvl = Rang, Pokal-Extras, Shop-Sachen
const nNm = (x) => { const c = shnCls(x); return c ? `<span class="${c}">${esc(x.name)}</span>` : esc(x.name); }; // Name mit Shop-Farbe
// Gesamtwertung; show = mit Balken, die von „vorher“ auf „jetzt“ wachsen (Zwischenstand-Show)
// Abend-Teams: Tabelle mit Teams (Mitglieder als kleine Avatare)
function renderNightTeams(s, { me = null, show = false, compact = false, kick = false } = {}) {
  const n = s.night, played = n.games.length > 0;
  const max = Math.max(1, ...n.teams.map((x) => x.pts));
  return `<div class="ntable teams ${compact ? 'compact' : ''} ${show ? 'anim' : ''}">${n.teams.map((x, i) => {
    const gain = show && x.before != null ? x.pts - x.before : null, move = show && x.beforeRank ? x.beforeRank - x.rank : 0;
    const w0 = show && x.before != null ? (x.before / max) * 100 : (x.pts / max) * 100, w1 = (x.pts / max) * 100;
    return `<div class="nrow ${x.members.some((m) => m.pid === me) ? 'me' : ''} ${x.rank === 1 && x.pts ? 'lead' : ''}" style="--c:${x.color};--i:${i}">
      <span class="nrank">${played ? x.rank : ''}</span><span class="nfaces">${x.members.map((m) => `<i>${m.av ? avatarSvg(m.av) + pvxHtml(m) : ''}</i>`).join('')}</span>
      <span class="nname"><b>${esc(x.name)}</b><small>${x.members.map((m) => kick ? `<span class="nkm">${nNm(m)}<button data-kick="${m.pid}" data-kname="${esc(m.name)}" title="${esc(m.name)} entfernen">${icon('x')}</button></span>` : nNm(m)).join(', ') || 'noch leer'}</small></span>
      <span class="nbar"><i style="--w0:${w0.toFixed(1)}%;--w1:${w1.toFixed(1)}%"></i></span>
      ${gain ? `<span class="ngain">+${gain}</span>` : ''}${move ? `<span class="nmove ${move > 0 ? 'up' : 'down'}">${move > 0 ? '▲' : '▼'}${Math.abs(move)}</span>` : ''}
      <span class="npts">${x.pts}</span></div>`;
  }).join('')}</div>`;
}
// kick = Gamemaster: Knopf zum Entfernen je Spieler
function renderNightTable(s, { me = null, show = false, compact = false, kick = false } = {}) {
  const n = s.night; if (!n) return '';
  if (n.teams) return renderNightTeams(s, { me, show, compact, kick });
  const max = Math.max(1, ...n.standings.map((x) => x.pts));
  const before = show && n.lastShow ? n.lastShow.before : null;
  const last = show && n.lastShow ? n.games[n.lastShow.game] : null;
  const played = n.games.length > 0;
  const many = n.standings.length > 12; // große Gruppe: zwei Spalten, ohne Balken und Joker-Zeile
  return `<div class="ntable ${compact ? 'compact' : ''} ${show ? 'anim' : ''} ${many ? 'many' : ''}" style="--rr:${Math.ceil(n.standings.length / (n.standings.length > 30 ? 3 : 2))}">${n.standings.map((x, i) => {
    const b = before?.[x.pid], gain = last?.rows.find((r) => r.pid === x.pid);
    const move = b ? b.rank - x.rank : 0;
    const w0 = b ? (b.pts / max) * 100 : (x.pts / max) * 100, w1 = (x.pts / max) * 100;
    return `<div class="nrow ${x.pid === me ? 'me' : ''} ${x.rank === 1 && x.pts ? 'lead' : ''}" style="--c:${x.color};--i:${i}">
      <span class="nrank">${played ? x.rank : ''}</span>${nAv(x, 'lg')}
      <span class="nname"><b>${nNm(x)}${x.on === false ? '<em class="noff">offline</em>' : ''}${x.cups ? `<em class="ncups" title="${x.cups} Quiznacht${x.cups === 1 ? '' : 'e'} gewonnen">${icon('trophy')}${x.cups}</em>` : ''}</b>${x.title ? `<span class="ntitle">${titleTag(x.title)}</span>` : ''}${gain ? `<small>${gain.place}. Platz${gain.notes?.length ? ' · ' + esc(gain.notes.join(' · ')) : ''}</small>` : compact ? '' : n.opts?.jokers && n.jokers ? `<small class="njmini">${Object.keys(N_JOKER).map((k) => `<i class="${(n.jokers[x.pid] || []).includes(k) ? 'used' : ''}" title="${N_JOKER[k][0]}">${icon(N_JOKER[k][1])}</i>`).join('')}</small>` : `<small>${x.games} Spiel${x.games === 1 ? '' : 'e'}</small>`}</span>
      <span class="nbar"><i style="--w0:${w0.toFixed(1)}%;--w1:${w1.toFixed(1)}%"></i></span>
      ${gain ? `<span class="ngain ${gain.pts < 0 ? 'neg' : ''}">${gain.pts < 0 ? '' : '+'}${gain.pts}</span>` : ''}${move ? `<span class="nmove ${move > 0 ? 'up' : 'down'}">${move > 0 ? '▲' : '▼'}${Math.abs(move)}</span>` : ''}
      <span class="npts">${x.pts}</span>${kick && !x.bot ? `<button class="ghost icon sm nkick" data-kick="${x.pid}" data-kname="${esc(x.name)}" title="${esc(x.name)} entfernen">${icon('x')}</button>` : ''}</div>`;
  }).join('') || '<div class="none">Noch niemand da – PIN eingeben und los.</div>'}</div>`;
}
function renderNightHead(s, sub) {
  const n = s.night;
  return `<div class="nhead"><span class="r-mk">${icon('trophy')}</span><div><small>${esc(sub || `Spiel ${n.games.length + 1}`)}</small><b>${esc(n.title)}</b></div></div>`;
}
// Ergebnis des letzten Spiels (Gewinner) – für den Zwischenstand
function nightLastGame(s) {
  const n = s.night, g = n.lastShow && n.games[n.lastShow.game];
  if (!g) return '';
  const win = g.rows.filter((r) => r.place === 1).map((r) => n.standings.find((x) => x.pid === r.pid)).filter(Boolean);
  return `<div class="nlast"><small>${esc(g.kind)} · ${esc(g.title)}${g.double ? ' · doppelte Punkte' : ''}</small><b>${icon('trophy')}${win.length > 6 ? `${win.slice(0, 4).map((x) => esc(x.name)).join(', ')} und ${win.length - 4} weitere` : win.map((x) => esc(x.name)).join(', ') || '–'} ${win.length > 1 ? 'gewinnen' : 'gewinnt'}</b></div>`;
}
// Abstimmung über die nächste Spielart (Anzeige, Gamemaster, Steuerpult)
function nightVoteHtml(n) {
  const v = n.vote; if (!v) return '';
  const max = Math.max(1, ...Object.values(v.counts));
  return `<div class="nvote ${v.done ? 'done' : ''}"><small>${icon('vote')} ${v.done ? 'Abgestimmt' : `Abstimmung · ${v.count} Stimme${v.count === 1 ? '' : 'n'}`}</small>${v.opts.map((t) => `<div class="nvrow ${v.winner === t ? 'win' : ''}"><span>${icon(NIGHT_TYPES[t]?.[1] || 'star')}${esc(NIGHT_TYPES[t]?.[0] || t)}</span><i style="--w:${Math.round((v.counts[t] / max) * 100)}%"></i><b>${v.counts[t]}</b></div>`).join('')}</div>`;
}
function nightBetsHtml(n) {
  const b = n.bets || []; if (!b.length) return '';
  return `<div class="npend"><small>Sieg-Wetten fürs nächste Spiel</small>${b.map((x) => `<span>${icon('coins')}<b>${esc(x.name)}</b> setzt ${x.stake} auf <b>${esc(x.targetName)}</b></span>`).join('')}</div>`;
}
function mvpHtml(n) {
  const r = n.mvp?.results; if (!r || !n.mvp.done) return '';
  return `<div class="nmvp">${r.map((c, i) => `<div class="naward" style="--i:${i}"><span class="r-mk">${icon(c.ic)}</span><div><small>${esc(c.t)}</small><b>${c.winners.length ? esc(c.winners.map((w) => w.name).join(', ')) : '–'}</b><i>${c.top ? `${c.top} Stimme${c.top === 1 ? '' : 'n'}` : 'keine Stimmen'}</i></div></div>`).join('')}</div>`;
}
// Pause-Bildschirm (Anzeige): Countdown, Stand, ein paar Zahlen
function pauseHtml(s, role = 'board') {
  const p = s.pause; if (!p) return '';
  if (p.until && p.left != null && !p.skew) { p.skew = 1; window.qpSkew = p.until - p.left * 1000 - Date.now(); } // Uhr des PCs ≈ eigene Uhr + Abstand
  const left = p.until ? Math.max(0, Math.round((p.until - (Date.now() + (window.qpSkew || 0))) / 1000)) : null;
  const mm = left != null ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '';
  const st = s.night ? s.night.standings.slice(0, 6).map((x) => ({ name: x.name, av: x.av, pvl: x.pvl, color: x.color, v: x.pts })) : (s.teams || []).slice().sort((a, b) => b.score - a.score).slice(0, 6).map((t) => ({ name: t.name, color: t.color, av: t.av || t.members?.[0]?.av, pvl: t.pvl || (t.av ? null : t.members?.[0]?.pvl), v: t.score }));
  return `<div class="pausefx ${role}"><div class="pz-in"><div class="pz-head"><span class="r-mk">${icon('coffee')}</span><b>Pause</b></div>
    ${left != null ? `<div class="pz-clock" data-until="${p.until}">${left > 0 ? mm : 'Gleich geht\'s weiter'}</div><small class="pz-sub">${left > 0 ? 'bis es weitergeht' : ''}</small>` : '<div class="pz-clock small">Gleich geht\'s weiter</div>'}
    ${role === 'board' ? `<div class="pz-grid ${p.facts?.length ? '' : 'one'}"><div class="pz-st"><small>Zwischenstand</small>${st.map((x, i) => `<div class="pz-row"><i>${i + 1}</i>${avatar(x, 'sm')}<span>${nNm(x)}</span><b>${nfmt(x.v)}</b></div>`).join('')}</div>
      ${p.facts?.length ? `<div class="pz-facts"><small>Bisher</small>${p.facts.map((f) => `<div class="pz-f"><span class="r-mk">${icon(f.ic)}</span><div><small>${esc(f.t)}</small><b>${esc(f.v)}</b></div></div>`).join('')}</div>` : ''}</div>` : ''}</div></div>`;
}
// Pause als eigene Ebene über allem (Anzeige: groß mit Stand, Handy: nur Hinweis + Uhr)
// Extra-Timer (host:count): großer Kreis am Rand – Anzeige, Spieler und Zuschauer; der Gamemaster sieht die Zahl im Knopf
let countEnd = 0, countTotal = 1;
function countLayer(s, role) {
  let el = document.getElementById('countLayer');
  if (!s.count) { countEnd = 0; el?.remove(); return; }
  countEnd = Date.now() + s.count.left; countTotal = s.count.total;
  if (role !== 'host' && !el) {
    el = document.createElement('div'); el.id = 'countLayer'; el.className = role;
    el.innerHTML = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="bg"/><circle cx="50" cy="50" r="44" class="fg" pathLength="100"/></svg><b></b>'; document.body.appendChild(el);
    requestAnimationFrame(countPlace); setTimeout(countPlace, 350);
  }
  countTick();
}
// sucht sich den Platz, an dem am wenigsten steht (damit nie Punkte oder Antworten verdeckt sind)
function countPlace() {
  const el = document.getElementById('countLayer'); if (!el) return;
  const w = el.offsetWidth, W = innerWidth, H = innerHeight, tk = document.body.classList.contains('has-ticker') ? 60 : 0, m = W > 760 ? 24 : 8;
  const X = [W - w - m, m, (W - w) / 2], Y = [(H - w) / 2, H - w - m - tk, H * .72 - w / 2, H * .28 - w / 2, 64 + m];
  const own = (e) => /^(img|svg|path|canvas|button|input|video)$/i.test(e.tagName) || [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
  let best = null;
  for (const x of X) for (const y of Y) { let c = 0;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) if (document.elementsFromPoint(x + (w * i) / 6, y + (w * j) / 6).some((e) => !el.contains(e) && !e.closest('#qpDeco, #qpDecoF') && own(e))) c++;
    if (!best || c < best.c) best = { x, y, c }; }
  el.style.left = `${best.x}px`; el.style.top = `${best.y}px`;
}
if (typeof addEventListener === 'function') addEventListener('resize', () => countPlace());
function countTick() {
  if (!countEnd) return;
  const left = Math.max(0, countEnd - Date.now()), n = Math.ceil(left / 1000), el = document.getElementById('countLayer'), num = document.getElementById('countNum');
  if (num) num.textContent = n ? `${n} s` : 'Zeit um';
  if (!el) return;
  el.classList.toggle('low', n <= 5); el.classList.toggle('done', !n);
  el.querySelector('.fg').style.strokeDashoffset = 100 - (left / countTotal) * 100;
  const b = el.querySelector('b'), t = n ? String(n) : 'Zeit um'; if (b.textContent !== t) b.textContent = t;
}
if (typeof document !== 'undefined') setInterval(countTick, 100);
function pauseLayer(s, role) {
  let el = document.getElementById('pauseLayer');
  const key = s.pause ? JSON.stringify([s.pause.until, s.pause.facts, role === 'board' ? s.night?.standings?.map((x) => x.pts) || s.teams?.map((t) => t.score) : 0]) : '';
  if (!s.pause) { el?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'pauseLayer'; document.body.appendChild(el); }
  if (el.dataset.k !== key) { el.dataset.k = key; el.innerHTML = pauseHtml(s, role); }
}
// Countdown in allen offenen Pause-Bildschirmen jede Sekunde weiterzählen
setInterval(() => { for (const el of document.querySelectorAll('.pz-clock[data-until]')) { const l = Math.max(0, Math.round((Number(el.dataset.until) - (Date.now() + (window.qpSkew || 0))) / 1000)); el.textContent = l > 0 ? `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}` : 'Gleich geht\'s weiter'; } }, 1000);
function renderNightFinal(s) {
  const st = s.night.teams ? s.night.teams.map((t) => ({ ...t, team: true })) : s.night.standings;
  return `<div class="nfinal${endStill(s, 'nf')}">${frameTop(s, 'trophy', 'Gesamt', 'sieger', { chip: ftChip('Quiznacht', esc(s.night.title)) })}
    ${endPodium(resultEntries(s), { rest: false })}
    ${mvpHtml(s.night)}
    ${missionsFinalHtml(s.night)}
    ${s.night.awards?.length ? `<div class="nawards">${s.night.awards.map((a, i) => `<div class="naward" style="--i:${i}"><span class="r-mk">${icon(a.icon)}</span><div><small>${esc(a.title)}</small><b>${esc(a.names.join(', '))}</b><i>${esc(a.note || '')}</i></div></div>`).join('')}</div>` : ''}
    ${renderNightTable(s, { compact: true })}</div>`;
}

// ---------- Quiznacht 1.66: Aufträge, Rivalen, Pflicht, Alles oder nichts, Herausforderung, Glücksrad, Pokal-Vitrine ----------
function dareHtml(n) {
  const d = n.dare; if (!d) return '';
  return `<div class="ndare ${d.choice || ''}"><small>${icon('flame')} Pflicht für ${esc(d.name)}</small><b>${esc(d.t)}</b>${d.choice === 'do' ? `<i class="ndc ok">${icon('check')}${esc(d.name)} macht's!</i>` : d.choice === 'no' ? `<i class="ndc no">${icon('x')}${esc(d.name)} kneift – minus 2 Punkte</i>` : ''}</div>`;
}
// Spieler mit der Pflicht: annehmen oder kneifen (−2)
const dareAskHtml = (n, me) => (n.dare?.pid === me && !n.dare.choice ? `<div class="row ndask"><button class="primary" data-dare="do">${icon('check')}Mach ich</button><button class="ghost" data-dare="no">${icon('x')}Lieber nicht (−2)</button></div>` : '');
// Gamemaster: Pflicht neu ziehen oder erlassen
const dareHostHtml = (n) => (n.dare ? `<div class="row ndhost">${n.dare.choice ? '' : `<button class="ghost sm" data-ndare="redraw">${icon('shuffle')}Neu ziehen</button>`}<button class="ghost sm" data-ndare="skip">${icon('x')}Erlassen</button></div>` : '');
function rivalsHtml(n, me) {
  if (!n.rivals?.length) return '';
  const seen = new Set(), pairs = [];
  for (const r of n.rivals) { const k = [r.pid, r.rival].sort().join(':'); if (seen.has(k)) continue; seen.add(k); pairs.push(r); }
  const pts = (id) => n.standings.find((x) => x.pid === id)?.pts ?? 0;
  return `<div class="nrivals"><small>${icon('swords')} Rivalen · wer am Ende vorne liegt: +3</small>${pairs.map((r) => { const a = pts(r.pid), b = pts(r.rival); return `<div class="nriv ${me && (me === r.pid || me === r.rival) ? 'me' : ''}"><b class="${a > b ? 'lead' : ''}">${esc(r.name)}</b><em>${a} : ${b}</em><b class="${b > a ? 'lead' : ''}">${esc(r.rivalName)}</b></div>`; }).join('')}</div>`;
}
function allinHtml(n, role) {
  const a = n.allin; if (!a || a.done) return '';
  return `<div class="nallin"><small>${icon('flame')} Finalrunde · Alles oder nichts</small><b>${a.locked ? 'Einsätze stehen – jetzt zählt\'s!' : `${a.count} Einsatz${a.count === 1 ? '' : 'e'} abgegeben`}</b><i>Sieger +Einsatz · obere Hälfte ±0 · untere Hälfte −Einsatz</i>
    ${a.stakes && (role === 'host' || a.locked) ? `<div class="nstakes">${a.stakes.filter((x) => x.v > 0).map((x) => `<span>${esc(x.name)} <b>${x.v}</b></span>`).join('')}</div>` : ''}</div>`;
}
function chalsHtml(n) {
  const c = (n.chals || []).filter((x) => x.ok); if (!c.length) return '';
  return `<div class="npend"><small>Herausforderungen</small>${c.map((x) => `<span>${icon('swords')}<b>${esc(x.aName)}</b> gegen <b>${esc(x.bName)}</b></span>`).join('')}</div>`;
}
function wheelResHtml(n) {
  const w = n.wheel; if (!w) return '';
  const s = w.segs[w.idx];
  return `<div class="nnextv ev">${icon('disc-3')}Glücksrad: ${esc(s.rule ? s.t : NIGHT_TYPES[s.type]?.[0] || s.type)}</div>`;
}
function missionsFinalHtml(n) {
  const m = n.missions, r = n.rivalRes;
  if (!m?.length && !r?.length) return '';
  return `<div class="nmiss">${m?.length ? `<div class="nmcol"><small>${icon('scroll-text')} Geheime Aufträge</small>${m.map((x) => `<div class="nmrow ${x.done ? 'ok' : ''}">${icon(x.done ? 'check' : 'x')}<b>${esc(x.name)}</b><span>${esc(x.t)}</span></div>`).join('')}</div>` : ''}
    ${r?.length ? `<div class="nmcol"><small>${icon('swords')} Rivalen</small>${r.map((x) => `<div class="nmrow ${x.won ? 'ok' : ''}">${icon(x.won ? 'check' : 'x')}<b>${esc(x.name)}</b><span>${x.won ? 'vor' : 'nicht vor'} ${esc(x.rival)}${x.won ? ' · +3' : ''}</span></div>`).join('')}</div>` : ''}</div>`;
}
// Herausforderung: eine Frage, zwei Spieler (Anzeige/Gamemaster/Zuschauer: role != 'duel'; Duellant: role 'duel')
function chalStageHtml(s, { role = 'board', me = null } = {}) {
  const d = s.night.duel; if (!d) return '';
  const L = 'ABCD', mine = d.ans?.[me];
  const side = (id, nm, av, c) => { const x = { name: nm, av, color: c || '#888', pvl: s.night.standings.find((y) => y.pid === id)?.pvl }; return `<div class="cp ${d.res?.w === id ? 'win' : d.res && d.res.l === id ? 'lose' : ''}" style="--c:${c || '#888'}">${avatar(x, 'xl')}<b>${nNm(x)}</b><small>${d.res ? (d.ans[id] != null ? `${L[d.ans[id]]} ${d.ans[id] === d.q.correct ? 'richtig' : 'falsch'}` : 'keine Antwort') : d.answered.includes(id) ? 'hat geantwortet' : 'überlegt …'}</small></div>`; };
  const opts = d.q.options.map((o, i) => `<button class="copt ${d.q.correct === i ? 'right' : ''} ${mine === i ? 'mine' : ''}" ${role === 'duel' && mine == null && !d.res ? `data-chal="${i}"` : 'disabled'}><i>${L[i]}</i>${esc(o)}</button>`).join('');
  return `<div class="chalst"><div class="chead"><span class="r-mk">${icon('swords')}</span><div><small>Herausforderung · Sieger klaut ${d.pts} Punkte</small><b>${d.res ? (d.res.w ? `${esc(d.res.wName)} gewinnt!` : 'Unentschieden – keiner punktet') : 'Wer ist schneller?'}</b></div>${d.res ? '' : `<span class="ctime" data-until="${d.until}">${d.left}</span>`}</div>
    <div class="crow">${side(d.a, d.aName, d.aAv, d.aColor)}<div class="cvs">VS</div>${side(d.b, d.bName, d.bAv, d.bColor)}</div>
    <div class="cq">${esc(d.q.text)}</div><div class="copts">${opts}</div></div>`;
}
setInterval(() => { for (const el of document.querySelectorAll('.ctime[data-until]')) el.textContent = Math.max(0, Math.round((Number(el.dataset.until) - Date.now()) / 1000)); }, 500);
// Glücksrad-Animation (Anzeige, Gamemaster, Handys)
function wheelFx(d) {
  document.querySelector('.whfx')?.remove();
  const n = d.segs.length, step = 360 / n, cols = ['#ffc83d', '#4cc9f0', '#f72585', '#7bd389', '#b388ff', '#ff8c42', '#3a86ff', '#ef476f'];
  const name = (s) => (s.rule ? s.t : NIGHT_TYPES[s.type]?.[0] || s.type), ic = (s) => (s.rule ? s.ic : NIGHT_TYPES[s.type]?.[1] || 'star');
  const grad = d.segs.map((_, i) => `${cols[i % cols.length]} ${i * step}deg ${(i + 1) * step}deg`).join(',');
  const end = 360 * 6 - (d.idx * step + step / 2);
  const el = document.createElement('div'); el.className = 'whfx';
  el.innerHTML = `<div class="dfx-flash"></div><div class="whbox"><div class="evtitle">${icon('disc-3')}Glücksrad!</div><div class="whwrap"><i class="whptr"></i>
    <div class="whwheel" style="background:conic-gradient(${grad});--end:${end}deg">${d.segs.map((s, i) => `<span style="--a:${i * step + step / 2}deg">${esc(name(s))}</span>`).join('')}</div></div>
    <div class="whres">${icon(ic(d.segs[d.idx]))}<b>${esc(name(d.segs[d.idx]))}</b><small>${d.segs[d.idx].rule ? 'gilt fürs nächste Spiel' : 'wird als Nächstes gespielt'}</small></div></div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('done'), 4300);
  setTimeout(() => el.classList.add('out'), 9000);
  setTimeout(() => el.remove(), 9600);
}
// kurze Ansagen: Auftrag erfüllt, Rivalen ausgelost
function nightNoteFx(d) {
  document.querySelector('.mfx')?.remove();
  const el = document.createElement('div'); el.className = 'mfx';
  el.innerHTML = d.kind === 'mission' ? `<span class="r-mk">${icon('scroll-text')}</span><div><small>Geheimer Auftrag erfüllt · +${d.pts}</small><b>${esc(d.name)}</b><em>${esc(d.t)}</em></div>`
    : `<span class="r-mk">${icon('swords')}</span><div><small>Rivalen ausgelost · wer am Ende vorne liegt: +3</small>${d.pairs.map((p) => `<b>${esc(p[0].name)} <i>vs</i> ${esc(p[1].name)}</b>`).join('')}</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), d.kind === 'mission' ? 6000 : 8000);
  setTimeout(() => el.remove(), d.kind === 'mission' ? 6600 : 8600);
}
// Pokal-Vitrine: Regal mit einem Pokal je gewonnener Quiznacht (wer, wann)
function trophyShelfHtml(list, { compact = false } = {}) {
  if (!list?.length) return `<div class="vitrine empty"><p class="muted">Noch keine gewonnene Quiznacht – nach der ersten steht hier ihr Pokal.</p></div>`;
  const fmt = (t) => new Date(t).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: compact ? '2-digit' : 'numeric' });
  const cup = (t, i) => `<div class="vcup" ${t.winners.length === 1 ? `data-prof="${esc(t.winners[0].name)}"` : ''} style="--i:${i};--c:${t.winners[0].color || 'var(--accent)'}"><span class="vic">${trophySvg({ shape: 'night', tier: t.finale ? 3 : 2, ic: 'trophy' })}</span><div class="vfaces">${t.winners.slice(0, 3).map((w) => `<span class="avatar sm face">${w.av ? avatarSvg(w.av) : ''}</span>`).join('')}</div><b>${profNames(t.winners.map((w) => w.name))}</b><small>${fmt(t.at)}</small>${compact ? '' : `<em>${esc(t.title)} · ${t.pts} Pkt</em>`}</div>`;
  if (compact) return `<div class="vitrine compact"><div class="vshelf">${list.slice(-8).map(cup).join('')}</div></div>`;
  const byYear = {}; for (const t of list) (byYear[new Date(t.at).getFullYear()] ||= []).push(t);
  const tally = {}; for (const t of list) for (const w of t.winners) { const k = w.name.toLowerCase(); (tally[k] ||= { name: w.name, av: w.av, n: 0 }).n++; }
  return `<div class="vitrine"><div class="vtally">${Object.values(tally).sort((a, b) => b.n - a.n).map((x) => `<div class="vt" data-prof="${esc(x.name)}"><span class="avatar face">${x.av ? avatarSvg(x.av) : ''}</span><b>${esc(x.name)}</b><span class="vtc">${Array.from({ length: Math.min(x.n, 10) }, () => trophySvg({ shape: 'night', tier: 2, ic: 'trophy' })).join('')}${x.n > 10 ? `<em>+${x.n - 10}</em>` : ''}</span><i>${x.n}</i></div>`).join('')}</div>
    ${Object.entries(byYear).sort((a, b) => b[0] - a[0]).map(([y, l]) => `<div class="vyear"><small>${y}</small><div class="vshelf">${l.map(cup).join('')}</div></div>`).join('')}</div>`;
}
// ---------- Pokal-Vitrine je Spieler (/api/vitrine): Pokale als Grafik, Vitrine + Großansicht zum Blättern ----------
const PV_MAT = [['#ffd2a1', '#cd7f32', '#6e3a12'], ['#ffffff', '#b9c3d8', '#5d6782'], ['#fff6b8', '#ffc83a', '#9a6206'], ['#f2ffff', '#7fe9ff', '#2a6fd0']];
const PV_LOCK = ['#3b416b', '#272c50', '#151832'];
const PV_JUNK = [['#e0a173', '#9a5a2e', '#4a2410'], ['#bdb8a0', '#77735c', '#34322a'], ['#a8a46a', '#5e5a32', '#24220f'], ['#e2ff7a', '#6f9a1a', '#1c2f05']];
// Schrott-Pokal: zerdrückt, Stück aus dem Rand, Henkel abgebrochen, Fuß gebrochen, Klebeband, Rost; je schlimmer die Stufe: Fliegen, Gestank, Giftschleim – steht auf einem Pappkarton
function pvJunk(it, m, g, dk, lock, ico) {
  const t = it.tier;
  const box = `<path d="M22 126h76v26H22z" fill="${lock ? '#1c2046' : '#8a6238'}"/><path d="M22 126h76l-4 6H26z" fill="${lock ? '#262b50' : '#a77a49'}"/>${lock ? '' : '<path d="M55 126h10v26H55z" fill="#d9c79c" opacity=".85"/><path d="M30 140l10 6M80 136l8-4" stroke="#5a3d1e" stroke-width="1.5"/>'}`;
  let cup = `<g transform="rotate(-13 60 118)">
    <path d="M29 33c-15 2-13 26 2 25" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/><path d="M92 31c7-1 10 4 8 9l-3-1 1 4" fill="none" stroke="${g}" stroke-width="6" stroke-linejoin="bevel"/>
    <path d="M27 24l24-4 6 10 9-11 27 4c-1 27-9 50-31 64-14-3-30-15-34-38z" fill="${g}" stroke="${dk}" stroke-width="1.6"/>
    <path d="M56 89h10l6 18H61z" fill="${g}" stroke="${dk}" stroke-width="1"/><path d="M34 107h25l-2 21H28z" fill="${g}" stroke="${dk}" stroke-width="1.2"/><path d="M63 108h22l7 20H62z" fill="${g}" stroke="${dk}" stroke-width="1.2" transform="rotate(6 75 118)"/>`;
  if (!lock) cup += `<path d="M44 34c6 10 2 16 10 24M74 30l-6 12 5 6-7 10" fill="none" stroke="${dk}" stroke-width="1.8"/><path d="M35 64c10 8 22 6 28 1" fill="none" stroke="${dk}" stroke-width="3" opacity=".45"/>
    <circle cx="79" cy="56" r="7" fill="#6e2f0c" opacity=".55"/><circle cx="38" cy="40" r="4.5" fill="#6e2f0c" opacity=".5"/><circle cx="47" cy="76" r="3" fill="#6e2f0c" opacity=".5"/>${ico(58, 50, 22)}
    <g transform="rotate(28 76 42)"><rect x="62" y="37" width="30" height="9" rx="2" fill="#cfc3a8"/><rect x="70" y="38" width="5" height="7" fill="#b9ab8c"/></g><g transform="rotate(-38 76 44)"><rect x="64" y="39" width="26" height="9" rx="2" fill="#d9cdb2"/></g>`;
  if (!lock && t >= 3) cup += `<path d="M53 26c2 10-3 14 0 22c2 6 6 4 6 9c0 4-5 4-5 0" fill="#9dff3a" stroke="#3d7a0a" stroke-width="1"/><path d="M80 72c1 6-2 8 0 12c1 3 4 2 4 5s-4 3-4 0" fill="#9dff3a" stroke="#3d7a0a" stroke-width="1"/>`;
  cup += '</g>';
  let extra = '';
  if (!lock && t >= 2) extra += `<g fill="none" stroke="${t >= 3 ? '#9dff3a' : '#9fb36a'}" stroke-width="2" stroke-linecap="round" opacity=".85" class="pv-stink"><path d="M38 14c-5-4 5-6 0-11"/><path d="M60 10c-5-4 5-6 0-11"/><path d="M82 14c-5-4 5-6 0-11"/></g>`;
  if (!lock && t >= 1) extra += [[96, 30], [20, 52], [100, 78]].slice(0, t >= 2 ? 3 : 2).map(([x, y], k) => `<g class="pv-fly" style="--k:${k}" transform="translate(${x} ${y})"><ellipse cx="-2.5" cy="-3" rx="3" ry="1.8" fill="#fff" opacity=".75"/><ellipse cx="2.5" cy="-3" rx="3" ry="1.8" fill="#fff" opacity=".75"/><circle r="2.6" fill="#111"/></g>`).join('');
  if (!lock && t >= 3) extra += `<ellipse cx="60" cy="125" rx="30" ry="4" fill="#9dff3a" opacity=".55"/>`;
  return box + cup + extra;
}
let PV_N = 0;
// Lorbeerzweige links + rechts (gespiegelt) im Material des Pokals: Stiel als Bogen, spitze Blätter abwechselnd außen/innen
const PV_LAUREL = (fill, dk) => {
  const leaf = 'M0 0C4.6-5 4.8-12 0-18C-4.8-12-4.6-5 0 0Z'; let o = '';
  for (let k = 0; k < 7; k++) {
    const d = 248 - k * 14, a = d * Math.PI / 180, x = 60 + Math.cos(a) * 50, y = 80 - Math.sin(a) * 50, dir = Math.atan2(Math.cos(a), Math.sin(a)) * 180 / Math.PI + 90;
    for (const side of [-42, 40]) o += `<path d="${leaf}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(dir + side).toFixed(0)}) scale(${(1 - k * 0.05).toFixed(2)})" fill="${fill}" stroke="${dk}" stroke-width=".8"/>`;
  }
  o += `<path d="${leaf}" transform="translate(15.5 63) rotate(${(Math.atan2(Math.cos(164 * Math.PI / 180), Math.sin(164 * Math.PI / 180)) * 180 / Math.PI + 90).toFixed(0)}) scale(.75)" fill="${fill}" stroke="${dk}" stroke-width=".8"/>`;
  const br = `<path d="M43 127A50 50 0 0 1 15 63" fill="none" stroke="${dk}" stroke-width="2.4" stroke-linecap="round"/>${o}`;
  return `<g>${br}</g><g transform="translate(120 0) scale(-1 1)">${br}</g>`;
};
// Quiznacht-Pokal: hoher Stufensockel, Kelch mit Deckel + Stern, Lorbeer, rote Bänder, Goldplakette
function nightCupBody(g, dk, lock, m) {
  const red = lock ? m[1] : '#c81e36', G = lock ? m[1] : g, rays = '';
  return `${rays}
    <path d="M6 146h108l3 10H3z" fill="#0d1022"/><path d="M6 146h108v2.5H6z" fill="${G}"/>
    <path d="M14 134h92l3 12H11z" fill="#141834"/><path d="M14 134h92v2.5H14z" fill="${G}"/>
    <path d="M26 118h68l3 16H23z" fill="#1c2046"/><path d="M26 118h68v2.5H26z" fill="${G}"/><rect x="38" y="123" width="44" height="9" rx="1.5" fill="${lock ? '#2a2f55' : g}" stroke="${dk}" stroke-width=".8"/>
    ${lock ? '' : '<text x="60" y="129.8" text-anchor="middle" font-size="6.2" font-weight="900" fill="#3a2205" font-family="GameDisplay, sans-serif" letter-spacing=".4">QUIZNACHT</text>'}
    <path d="M52 118l2-14h12l2 14z" fill="${G}" stroke="${dk}" stroke-width="1"/><path d="M52 112h16M53 107h14" stroke="${dk}" stroke-width="1.2"/><ellipse cx="60" cy="101" rx="9" ry="4.5" fill="${G}" stroke="${dk}" stroke-width="1"/>
    ${PV_LAUREL(lock ? m[1] : g, lock ? m[2] : dk)}
    <path d="M22 34c-20 0-20 36 9 38M98 34c20 0 20 36-9 38" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round"/>
    <path d="M18 34c-8 10-6 26 1 38l-5 12M102 34c8 10 6 26-1 38l5 12" fill="none" stroke="${red}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M20 26h80v24c0 30-18 46-40 48-22-2-40-18-40-48z" fill="${G}" stroke="${dk}" stroke-width="1.8"/>
    ${lock ? '' : '<path d="M28 32h9v22c0 16 5 28 13 36-15-6-22-19-22-36z" fill="#fff" opacity=".42"/>'}
    <path d="M20 28h80" stroke="${dk}" stroke-width="2.4"/><path d="M27 58h66" stroke="${dk}" stroke-width="1.6" opacity=".6"/>
    <path d="M20 26c4-11 76-11 80 0z" fill="${G}" stroke="${dk}" stroke-width="1.2"/>
    <path d="M47 16l-3-11 9 6 7-9 7 9 9-6-3 11z" fill="${G}" stroke="${dk}" stroke-width="1.1"/>${lock ? '' : '<circle cx="44" cy="5" r="2" fill="#c81e36"/><circle cx="60" cy="2" r="2.2" fill="#c81e36"/><circle cx="76" cy="5" r="2" fill="#c81e36"/>'}
    ${lock ? '' : `<g transform="translate(43 33) scale(1.42)" fill="none" stroke="${dk}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS.trophy}</g>`}`;
}
function trophySvg(it, { big = false } = {}) {
  const lock = it.tier < 0, m = lock ? PV_LOCK : it.shape === 'junk' ? PV_JUNK[it.tier] : PV_MAT[it.tier], id = 'pv' + ++PV_N, g = `url(#${id})`, dk = m[2];
  const ico = (x, y, s, w = 2.4, col = dk) => (lock ? '' : `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[it.ic] || ICONS.trophy}</g>`);
  const shine = (d) => (lock ? '' : `<path d="${d}" fill="#fff" opacity=".38"/>`);
  const ped = `<path d="M22 128h76l4 24H18z" fill="#1c2046"/><path d="M22 128h76l1 4H21z" fill="#3a4170"/><rect x="44" y="136" width="32" height="9" rx="1.5" fill="${lock ? '#2a2f55' : m[1]}" opacity=".85"/>`;
  const cup = (extra = '') => `<path d="M30 30c-16 0-16 30 6 32M90 30c16 0 16 30-6 32" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/>
    <path d="M28 20h64v24c0 26-14 42-32 44-18-2-32-18-32-44z" fill="${g}" stroke="${dk}" stroke-width="1.5"/>${shine('M34 26h8v20c0 14 4 24 10 30-12-4-18-16-18-30z')}
    <rect x="54" y="88" width="12" height="18" fill="${g}"/><ellipse cx="60" cy="90" rx="9" ry="3" fill="${dk}" opacity=".35"/><path d="M40 106h40l6 22H34z" fill="${g}" stroke="${dk}" stroke-width="1.2"/>${ico(60, 50, 28)}${extra}`;
  let body = '';
  if (it.shape === 'cup') body = ped + cup();
  else if (it.shape === 'big') body = PV_LAUREL(lock ? m[1] : g, lock ? m[2] : dk) + ped
    + cup(`<path d="M28 20c4-10 60-10 64 0z" fill="${g}" stroke="${dk}" stroke-width="1.2"/><path d="M60 0l3.5 7 7.5 1-5.5 5 1.5 7.5L60 17l-7 3.5 1.5-7.5L49 8l7.5-1z" fill="${g}" stroke="${dk}" stroke-width="1"/>`);
  else if (it.shape === 'night') body = nightCupBody(g, dk, lock, m);
  else if (it.shape === 'medal') body = `<path d="M38 4h16l14 60H52z" fill="${lock ? m[1] : '#e2364d'}"/><path d="M82 4H66L52 64h16z" fill="${lock ? m[0] : '#3d6cf0'}"/>
    <path d="M60 146l-7-6h14z" fill="#1c2046"/><rect x="57" y="118" width="6" height="26" fill="#1c2046"/><path d="M36 150h48l3 6H33z" fill="#1c2046"/>
    <circle cx="60" cy="90" r="33" fill="${g}" stroke="${dk}" stroke-width="2"/><circle cx="60" cy="90" r="25" fill="none" stroke="${dk}" stroke-width="1.5" opacity=".45"/>${shine('M38 80a24 24 0 0 1 20-18c-8 6-14 12-16 24z')}${ico(60, 90, 30)}`;
  else if (it.shape === 'statue') body = `<path d="M34 98h52l6 54H28z" fill="#1c2046"/><path d="M34 98h52v5H34z" fill="#3a4170"/><rect x="44" y="118" width="32" height="10" rx="1.5" fill="${lock ? '#2a2f55' : m[1]}" opacity=".85"/>
    <ellipse cx="60" cy="96" rx="30" ry="6" fill="${g}"/>${lock ? `<path d="M30 92c0-50 60-50 60 0z" fill="${m[1]}"/>` : `<g transform="translate(26 22) scale(2.85)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${dk}" stroke-width="3.6">${ICONS[it.ic] || ICONS.trophy}</g><g stroke="${g}" stroke-width="2.2">${ICONS[it.ic] || ICONS.trophy}</g></g>`}`;
  else if (it.shape === 'plaque') body = `<path d="M50 112h20v18H50z" fill="#5a3a1c"/><path d="M26 128h68l4 24H22z" fill="#6b4524"/><path d="M26 128h68l1 4H25z" fill="#8a5d34"/>
    <path d="M26 10h68v50c0 30-18 46-34 54-16-8-34-24-34-54z" fill="${g}" stroke="${dk}" stroke-width="2"/><path d="M33 17h54v42c0 24-14 38-27 45-13-7-27-21-27-45z" fill="none" stroke="${dk}" stroke-width="1.5" opacity=".45"/>${shine('M33 17h10v40c0 18 6 30 14 40-16-8-24-20-24-40z')}${ico(60, 56, 38)}`;
  else if (it.shape === 'egg') { // Osterei im Nest
    const cs = ['#ff5f8f', '#ffc83a', '#5fd3ff', '#9dff3a', '#b57aff'], h = [...(it.ic || '')].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 0), c = (k) => (lock ? m[1] : cs[(h + k) % cs.length]), cid = id + 'c';
    body = `<path d="M30 128h60l4 24H26z" fill="#1c2046"/><path d="M30 128h60l1 4H29z" fill="#3a4170"/><clipPath id="${cid}"><path d="M60 22c-22 0-36 40-36 64 0 22 16 36 36 36s36-14 36-36c0-24-14-64-36-64z"/></clipPath>
      <g clip-path="url(#${cid})"><rect x="20" y="18" width="80" height="108" fill="${c(0)}"/>${lock ? '' : `<rect x="20" y="48" width="80" height="7" fill="${c(1)}"/><path d="M20 78l8-10 8 10 8-10 8 10 8-10 8 10 8-10 8 10 8-10 8 10v12H20z" fill="${c(2)}"/><rect x="20" y="104" width="80" height="6" fill="${c(1)}"/>${[30, 44, 58, 72, 86].map((x) => `<circle cx="${x}" cy="62" r="2.6" fill="#fff"/>`).join('')}`}</g>
      <path d="M60 22c-22 0-36 40-36 64 0 22 16 36 36 36s36-14 36-36c0-24-14-64-36-64z" fill="none" stroke="${lock ? m[2] : '#2a1a40'}" stroke-width="2"/>${shine('M42 44c4-10 10-14 14-14-6 6-10 16-11 26z')}
      <path d="M22 118c10 12 66 12 76 0l2 10H20z" fill="${lock ? '#2a2f55' : '#a8793f'}" stroke="${lock ? m[2] : '#5a3a1c'}" stroke-width="1.5"/>`;
  }
  else body = pvJunk(it, m, g, dk, lock, ico);
  const spark = !lock && it.tier === 3 && it.shape !== 'junk' ? `<g class="pv-spk" fill="#fff"><path d="M14 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M104 18l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z"/><path d="M100 96l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z"/></g>` : '';
  return `<svg class="pv-svg ${big ? 'big' : ''}" viewBox="0 0 120 160" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient></defs>
    ${lock ? '' : `<ellipse cx="60" cy="154" rx="44" ry="5" fill="#000" opacity=".35"/>`}${body}${lock ? '<text x="60" y="66" text-anchor="middle" font-size="34" font-weight="800" fill="#5b6296" font-family="GameDisplay, sans-serif">?</text>' : ''}${spark}</svg>`;
}
const pvTierName = (x) => (x.tier < 0 ? 'Noch offen' : (x.tiers || PV_TIERS)[x.tier]);
const PV_TIERS = ['Bronze', 'Silber', 'Gold', 'Diamant'];
const pvNew = (it) => it.at && Date.now() - it.at < 3 * 864e5;
function pvGridHtml(v) {
  const order = Object.keys(v.shelves);
  return `<div class="pv-shelves">${order.map((k) => { const l = v.items.map((x, i) => [x, i]).filter(([x]) => x.shelf === k), n = l.filter(([x]) => x.tier >= 0).length;
    if (k === 'champ' && !l.length) return '';
    return `<div class="pv-shelf ${k === 'champ' ? 'champ' + (l.length > 4 ? ' cwide' : '') : ''} ${l.length > 8 ? 'wide' : ''}"><small>${esc(v.shelves[k])} <i>${k === 'champ' ? l.length + '×' : `${n} / ${l.length}`}</i></small><div class="pv-row">${l.map(([x, i]) => `<button class="pv-it ${x.tier < 0 ? 'lock' : 't' + x.tier} ${x.neg ? 'neg' : ''} ${x.secret ? 'secret' : ''}" data-pvi="${i}" title="${esc(x.name)} – ${esc(x.how)}">${pvNew(x) ? '<em class="pv-new">Neu</em>' : ''}${trophySvg(x)}<b>${esc(x.tier < 0 && x.secret && !x.hidden ? '???' : x.tier < 0 ? x.base || x.name : x.name)}</b><i class="pv-cnt">${x.secret && x.tier < 0 && !x.hidden ? 'Geheim' : x.night ? `${nfmt(x.v)} Punkte` : x.next ? `${nfmt(x.v)} / ${nfmt(x.next)}` : 'Max'}</i></button>`).join('')}</div></div>`; }).join('')}</div>`;
}
// Übersicht „Extras“: was welcher Pokal ab welcher Stufe freischaltet + Buzzer je Sammler-Rang
const PV_BZ_RANKS = [['Sammler', 5, 'Bronze-Buzzer'], ['Kenner', 15, 'Silber-Buzzer'], ['Meister', 30, 'Gold-Buzzer + Einlauf-Ansage'], ['Legende', 50, 'Diamant-Buzzer + Einlauf-Ansage'], ['Unsterblich', 80, 'Regenbogen-Buzzer + Einlauf-Ansage']];
function pvExtrasHtml(v) {
  const rows = [];
  v.items.forEach((x, i) => (x.unl || []).forEach((u) => { const st = x.tiers.indexOf(u.at); rows.push({ u, x, i, need: `${nfmt(x.steps[st])} ${x.unit}` }); }));
  const W = ['Buzzer', 'Avatar', 'Anzeige', 'Overlay'];
  rows.sort((a, b) => W.indexOf(a.u.w) - W.indexOf(b.u.w));
  const l = v.level?.l || 0;
  return `<div class="pv-extras"><div class="pvx-col"><small>Durch Pokale</small>${rows.map(({ u, x, i, need }) => `<button class="pvx-row ${u.ok ? 'ok' : ''}" data-pvi="${i}"><span class="pvx-ic">${icon(u.ok ? 'check' : 'lock')}</span><span><b>${esc(u.n)}</b><small>${esc(u.w)} · Pokal „${esc(x.base || x.name)}“ ab ${esc(u.at)} (${esc(need)})</small></span></button>`).join('')}</div>
    <div class="pvx-col"><small>Durch den Sammler-Rang</small>${PV_BZ_RANKS.map(([n, p, t], k) => `<div class="pvx-row ${l > k ? 'ok' : ''}"><span class="pvx-ic">${icon(l > k ? 'check' : 'lock')}</span><span><b>${esc(t)}</b><small>Rang ${esc(n)} (ab ${p} Punkten)</small></span></div>`).join('')}
    <div class="pvx-row"><span class="pvx-ic">${icon('zap')}</span><span><b>Gold-Buzzer</b><small>auch mit dem Titel „Blitzfinger“ (3× Award „Schnellster Buzzer“)</small></span></div>
    ${v.eggs ? `<small style="margin-top:10px">Durch Easter Eggs · ${v.eggs.n} von ${v.eggs.of} gefunden</small>${v.eggs.rewards.map((r) => `<div class="pvx-row ${r.ok ? 'ok' : ''}"><span class="pvx-ic">${icon(r.ok ? 'check' : 'lock')}</span><span><b>${esc(r.name)}</b><small>${esc(r.w)} · ab ${r.at === v.eggs.of ? 'allen' : r.at} Easter Egg${r.at === 1 ? '' : 's'}</small></span></div>`).join('')}` : ''}
    </div><div class="pvx-col">${v.sets ? `<small>Sammel-Sets · alle Pokale (ohne Schrott, Easter Eggs, Geheimnisse)</small>${v.sets.map((x) => `<div class="pvx-row ${x.ok ? 'ok' : ''}"><span class="pvx-ic">${icon(x.ok ? 'check' : 'lock')}</span><span><b>${esc(x.n)}</b><small>${esc(x.w)}</small></span></div>`).join('')}
      <div class="pvx-row ${v.prestigeOk ? 'ok' : ''}"><span class="pvx-ic">${icon('star')}</span><span><b>Prestige${v.prestige ? ` · schon ${v.prestige}×` : ''}</b><small>Mit dem Gold-Set: alle guten Pokale zurücksetzen, Stern am Avatar, neu sammeln</small></span>${v.prestigeOk && window.pvHook?.prestige ? '<button class="primary sm" data-prestige>Prestige!</button>' : ''}</div>` : ''}
    ${v.gold ? `<small style="margin-top:10px">Goldene Avatar-Teile</small>${v.gold.map((x) => `<div class="pvx-row ${x.ok ? 'ok' : ''}"><span class="pvx-ic">${icon(x.ok ? 'check' : 'lock')}</span><span><b>${esc(x.n)}</b><small>${esc(x.how)}</small></span></div>`).join('')}` : ''}
    ${v.tunes ? `<small style="margin-top:10px">Eigene Siegesmusik · ab Sammler-Rang Meister</small><div class="pvx-tunes">${Object.entries(v.tunes).map(([k, n]) => `<button class="ghost sm ${v.tune === k ? 'on' : ''}" data-tune="${k}" ${v.tuneOk ? '' : 'disabled'}>${icon(v.tune === k ? 'check' : 'music')}${esc(n)}</button>`).join('')}</div>${!v.tuneOk ? '<p class="pvx-note">Noch gesperrt – erst ab Sammler-Rang Meister.</p>' : !window.pvHook?.tune ? '<p class="pvx-note">Auswählen geht im Spiel über den Stern.</p>' : ''}` : ''}
    <p class="pvx-note">Punkte für den Rang: jeder Pokal nach Stufe Bronze 1 · Silber 2 · Gold 3 · Diamant 4, Schrott-Pokale immer 1. Gilt jemand für mehrere Buzzer, zählt der beste (Bronze &lt; Silber &lt; Gold &lt; Feuer &lt; Diamant &lt; Regenbogen).</p></div></div>`;
}
// Einzahl: „1 Sieg“ statt „1 Siege“
const pvUnit = (n, u) => (n !== 1 ? u : String(u).replace(/^((?:Quiznacht-)?)Siege\b/, '$1Sieg').replace(/^Spiele\b/, 'Spiel').replace(/^Quiznächte\b/, 'Quiznacht').replace(/^Saisons\b/, 'Saison').replace(/^Spielarten\b/, 'Spielart').replace(/^Awards\b/, 'Award').replace(/^Abend-Punkte\b/, 'Abend-Punkt').replace(/Antworten\b/, 'Antwort'));
// Großansicht: wofür es den Pokal gibt + welche Stufe wann und wofür verdient
const pvWhat = (x) => (x.secret ? String(x.how).split(' · ')[0] : /^×/.test(x.unit) ? `Zählt, wie oft: ${x.unit.slice(1).trim()}` : `Zählt: ${x.unit}`);
function pvWhyHtml(x, v) {
  const T = x.tiers || v.tiers || PV_TIERS, d = (t) => (t ? `am ${new Date(t).toLocaleDateString('de-AT')}` : 'schon vor der Vitrine');
  const u = (n) => (/^×/.test(x.unit) ? `${nfmt(n)}× ${x.unit.slice(1).trim()}` : x.unit === '×' ? `${nfmt(n)}×` : `${nfmt(n)} ${pvUnit(n, x.unit)}`);
  const got = x.tier >= 0 ? x.steps.slice(0, x.tier + 1).map((st, k) => `<li>${icon('check')}<b>${esc(T[k])}</b><span>für ${esc(u(st))}</span><small>${d(x.ats?.[k])}</small></li>`).join('') : '';
  return `<div class="pv-why"><p><b>Wofür:</b> ${esc(pvWhat(x))}</p>${got ? `<ul>${got}</ul>` : ''}</div>`;
}
// Liste „Wofür?“: jeder Pokal mit Bedingung je Stufe, Stand und wann welche Stufe verdient wurde
function pvListHtml(v) {
  const d = (t) => (t ? new Date(t).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: '2-digit' }) : 'vor der Vitrine');
  const row = (x, i) => {
    if (x.night) return `<button class="pvl-row t${x.tier}" data-pvi="${i}"><span class="pvl-fig">${trophySvg(x)}</span><span class="pvl-name"><b>${esc(x.night.title)}</b><small>Quiznacht gewonnen · ${nfmt(x.v)} Punkte</small></span><span class="pvl-steps"><span class="ok">${x.tier === 3 ? 'Saisonfinale' : 'Gold'}<small>am ${d(x.at)}</small></span></span><span class="pvl-now"></span></button>`;
    const hid = x.secret && x.tier < 0; // Geheimnisse: auch der Gamemaster sieht hier nichts, bis man es geschafft hat
    const name = hid ? 'Geheimnis' : x.tier < 0 ? x.base || x.name : x.name;
    const what = hid ? 'Wird erst verraten, wenn du es geschafft hast' : x.secret ? String(x.how).split(' · ')[0] : /^×/.test(x.unit) ? `Zählt: wie oft ${x.unit.slice(1).trim()}` : `Zählt: ${x.unit}`;
    const steps = hid ? '' : x.steps.map((st, k) => `<span class="${k <= x.tier ? 'ok' : ''}">${esc((x.tiers || PV_TIERS)[k])} <b>${nfmt(st)}</b>${k <= x.tier ? `<small>${icon('check')}${d(x.ats?.[k])}</small>` : ''}</span>`).join('');
    return `<button class="pvl-row ${x.tier < 0 ? 'lock' : 't' + x.tier} ${x.neg ? 'neg' : ''}" data-pvi="${i}"><span class="pvl-fig">${trophySvg(x)}</span><span class="pvl-name"><b>${esc(name)}</b><small>${esc(what)}</small></span><span class="pvl-steps">${steps}</span><span class="pvl-now">${hid ? '' : `<b>${nfmt(x.v)}</b><small>${/^×/.test(x.unit) ? 'mal' : esc(x.unit)}</small>`}</span></button>`;
  };
  const order = Object.keys(v.shelves);
  return `<div class="pv-list">${order.map((k) => { const l = v.items.map((x, i) => [x, i]).filter(([x]) => x.shelf === k); if (!l.length) return '';
    return `<div class="pvl-sec"><small>${esc(v.shelves[k])}</small>${l.map(([x, i]) => row(x, i)).join('')}</div>`; }).join('')}</div>`;
}
function pvBigHtml(v, i) {
  if (v.items[i]?.night) { const x = v.items[i], n = x.night;
    return `<div class="pv-big night t${x.tier}"><button class="pv-nav" data-pvgo="-1" title="Vorheriger (←)">${icon('chevron-left')}</button>
    <div class="pv-stage"><div class="pv-spot"></div><div class="pv-turn" data-pv3d="${i}">${trophySvg(x, { big: true })}</div></div>
    <div class="pv-info"><small>Quiznacht-Pokale · ${i + 1} / ${v.items.filter((y) => y.night).length}</small><b>${esc(n.title)}</b><span class="pv-tier">${n.finale ? 'Saisonfinale – Champion' : 'Quiznacht-Champion'}</span>
      <p class="pv-nstats"><span><b>${nfmt(n.pts)}</b><small>Punkte</small></span><span><b>${n.games}</b><small>Spiele</small></span><span><b>${n.players}</b><small>Spieler</small></span></p>
      <p>Gewonnen am ${new Date(x.at).toLocaleDateString('de-AT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${n.co?.length ? ` · geteilt mit ${esc(n.co.join(' & '))}` : ''}</p></div>
    <button class="pv-nav" data-pvgo="1" title="Nächster (→)">${icon('chevron-right')}</button></div>`; }
  const x = v.items[i], prog = x.next ? Math.min(100, Math.round((x.v / x.next) * 100)) : 100;
  return `<div class="pv-big ${x.tier < 0 ? 'lock' : 't' + x.tier} ${x.neg ? 'neg' : ''} ${x.secret ? 'secret' : ''}"><button class="pv-nav" data-pvgo="-1" title="Vorheriger (←)">${icon('chevron-left')}</button>
    <div class="pv-stage"><div class="pv-spot"></div><div class="pv-turn" data-pv3d="${i}">${trophySvg(x, { big: true })}</div></div>
    <div class="pv-info"><small>${esc(v.shelves[x.shelf])} · ${i + 1} / ${v.items.length}</small><b>${esc(x.tier < 0 && x.secret && !x.hidden ? '???' : x.tier < 0 ? x.base || x.name : x.name)}</b><span class="pv-tier">${pvTierName(x)}</span>
      ${x.hidden ? '<p class="pv-secret">Geheim – nur du als Gamemaster siehst, wofür es ihn gibt.</p>' : ''}${x.secret && x.tier < 0 && !x.hidden ? '<p class="pv-secret">Ein Geheimnis. Was man dafür tun muss, steht erst hier, wenn du es geschafft hast.</p>' : `<div class="pv-steps">${x.steps.map((s, k) => `<span class="${k <= x.tier ? 'on' : ''} s${k}"><i></i>${esc((x.tiers || v.tiers)[k])}<em>${nfmt(s)}</em></span>`).join('')}</div>
      <div class="pv-bar"><i style="width:${prog}%"></i></div><p>${nfmt(x.v)} ${esc(pvUnit(x.v, x.unit))} · ${esc(x.how)}</p>${pvWhyHtml(x, v)}`}${(x.unl || []).map((u) => `<p class="pv-unl ${u.ok ? 'ok' : ''}">${icon(u.ok ? 'check' : 'lock')}<span>${u.ok ? 'Freigeschaltet' : `Ab ${esc(u.at)}`}: <b>${esc(u.n)}</b> <small>(${esc(u.w)})</small></span></p>`).join('')}</div>
    <button class="pv-nav" data-pvgo="1" title="Nächster (→)">${icon('chevron-right')}</button></div>`;
}
// Easter-Egg-Effekte: Party (Konami), Kopfstand, Konfettiregen, Applaus, Geburtstag, Gespenst
function eggFxShow(d, { sound = false } = {}) {
  const el = document.createElement('div'); el.className = 'eggfx eggfx-' + d.kind;
  const av = d.av ? `<span class="avatar face xxl">${avatarSvg(d.av)}</span>` : '';
  const conf = (n) => Array.from({ length: n }, (_, i) => `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * 1.2).toFixed(2)}s;--h:${Math.floor(Math.random() * 360)}"></i>`).join('');
  if (d.kind === 'party') el.innerHTML = `<div class="egg-conf">${conf(60)}</div><div class="egg-box egg-dance">${av}<b>${esc(d.name)}</b><em>hat den Cheat-Code gefunden!</em></div>`;
  else if (d.kind === 'flip') el.innerHTML = `<div class="egg-box egg-flip">${av}<b>${esc(d.name)}</b><em>steht Kopf</em></div>`;
  else if (d.kind === 'regen') el.innerHTML = `<div class="egg-conf">${conf(120)}</div><div class="egg-tag">${esc(d.name)} lässt es regnen</div>`;
  else if (d.kind === 'gg') el.innerHTML = `<div class="egg-box"><b class="egg-gg">GG</b><em>${esc(d.name)} applaudiert</em></div>`;
  else if (d.kind === 'bday') el.innerHTML = `<div class="egg-conf">${conf(80)}</div><div class="egg-box egg-dance"><span class="avatar face xxl">${avatarSvg(d.av)}<i class="avx avx-bday"><svg viewBox="0 0 30 34"><path d="M15 2 3 32h24z" fill="#ff5fa2" stroke="#3a0b22" stroke-width="2" stroke-linejoin="round"/><path d="M8 20h14M11 12h8" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="3" r="3.4" fill="#ffd23f"/></svg></i></span><b>Alles Gute, ${esc(d.name)}!</b><em>Heute ist Geburtstag</em></div>`;
  else if (d.kind === 'ghostfly') el.innerHTML = `<div class="egg-ghost">${icon('ghost')}</div>`;
  else return;
  document.body.appendChild(el);
  if (sound) { if (d.kind === 'gg') sfx.applause(); else if (d.kind === 'party' || d.kind === 'bday') sfx.cheer(); else if (d.kind === 'regen') sfx.tusch(); }
  setTimeout(() => el.classList.add('out'), d.kind === 'ghostfly' ? 5600 : 3400); setTimeout(() => el.remove(), d.kind === 'ghostfly' ? 6000 : 4000);
}
// Einlauf auf der Anzeige: Spieler ab Sammler-Rang „Meister“ betritt das Spiel
function pvEntranceFx(d) {
  const legend = d.l >= 4, el = document.createElement('div'); el.className = `pventry pvl${d.l} ${legend ? 'legend' : ''}`;
  el.innerHTML = `${legend ? '<div class="pve-beams"><i></i><i></i><i></i><i></i><i></i><i></i></div>' : ''}<div class="pve-in"><span class="avatar face xxl pvl pvl${d.l}">${avatarSvg(d.av)}</span><div><small>${legend ? `Achtung, eine Legende! · ${esc(d.n)} · ${d.c} Pokale` : `${esc(d.n)} · ${d.c} Pokale`}</small><b>${esc(d.name)}</b><em>${d.egg ? 'Der Schatzjäger kommt!' : legend ? 'betritt die Arena – verneigt euch!' : 'betritt die Arena'}</em></div></div>`;
  document.body.appendChild(el); const T = legend ? 6200 : 3600; setTimeout(() => el.classList.add('out'), T); setTimeout(() => el.remove(), T + 700);
  if (legend && d.sound) { try { sfx.drumroll(1.6); setTimeout(() => sfx.tusch(), 1700); const u = new SpeechSynthesisUtterance(`Achtung! Hier kommt die Legende ${d.name}!`); u.lang = 'de-DE'; u.rate = 0.95; setTimeout(() => speechSynthesis.speak(u), 2400); } catch {} }
}
// Ansagen des Gamemasters: Gnade/Strafe, Joker, Spotlight, Prestige – mit seiner Figur als Absender
function gmFxShow(d) {
  document.querySelector('.gmfx')?.remove();
  const el = document.createElement('div'); el.className = `gmfx gmfx-${d.kind} ${d.kind === 'mercy' ? (d.d > 0 ? 'up' : 'down') : ''}`;
  const A = (av, c = '') => (av ? `<span class="avatar face ${c}">${avatarSvg(av)}</span>` : '');
  const from = d.gm ? `<div class="gmfx-from">${A(d.gm.av, 'sm')}<span>${icon(d.gm.look)}${esc(d.gm.name)}</span></div>` : '';
  let body = '', T = 5200;
  if (d.kind === 'mercy') body = `<div class="gmfx-big">${A(d.av, 'xl')}<div><small>${d.d > 0 ? 'Gnade vom Gamemaster' : 'Strafe vom Gamemaster'}</small><b>${esc(d.name)}</b><em class="gmfx-pts">${d.d > 0 ? '+' : '−'}${Math.abs(d.d)}</em>${d.why ? `<p>„${esc(d.why)}“</p>` : ''}</div></div>`;
  else if (d.kind === 'joker') body = `<div class="gmfx-big">${A(d.av, 'xl')}<div><small>Geschenk vom Gamemaster</small><b>${esc(d.name)}</b><em class="gmfx-j">${icon(d.ic)}${esc(d.t)}</em><p>${esc(d.d)}</p></div></div>`;
  else if (d.kind === 'jokerUse') { body = `<div class="gmfx-big">${A(d.av, 'lg')}<div><small>Joker eingesetzt</small><b>${esc(d.name)}</b><em class="gmfx-j">${icon(d.ic)}${esc(d.t)} · ${esc(d.txt)}</em></div></div>`; T = 3600; }
  else if (d.kind === 'prestige') body = `<div class="gmfx-big">${A(d.av, 'xl')}<div><small>Prestige ${d.n}!</small><b>${esc(d.name)}</b><em class="gmfx-j">${icon('star')}Alle Pokale auf Gold – und alles von vorn</em></div></div>`;
  else if (d.kind === 'spot') {
    T = 10000; const st = d.st;
    const tile = (v, l) => `<div class="spt-t"><b>${v}</b><small>${l}</small></div>`;
    body = `<div class="spot"><div class="spot-l">${avatar({ av: d.av, pvl: d.pvl, color: 'var(--accent)' }, 'xxl')}<b>${esc(d.name)}</b>${d.title ? `<span class="spot-title">${esc(d.title)}</span>` : ''}${d.champ ? `<span class="spot-champ">${icon('crown')}Champion · seit ${d.champ.days} Tag${d.champ.days === 1 ? '' : 'en'}</span>` : ''}</div>
      <div class="spot-r"><small>Im Rampenlicht</small>${d.rank ? `<div class="spot-now">Gerade Platz <b>${d.rank}</b> von ${d.of}${d.score != null ? ` · ${nfmt(d.score)} Punkte` : ''}</div>` : ''}
        ${st ? `<div class="spt">${tile(nfmt(st.games), 'Spiele')}${tile(nfmt(st.wins), 'Siege')}${tile(nfmt(st.nightWins), 'Quiznacht-Siege')}${tile(nfmt(st.right), 'Richtige')}${tile(`${st.cups}/${st.of}`, 'Pokale')}${st.prestige ? tile(`${st.prestige}×`, 'Prestige') : ''}</div>${st.lv ? `<div class="spot-lv">${icon('trophy')}Sammler-Rang: <b>${esc(st.lv)}</b></div>` : ''}` : '<p class="muted">Noch kein Profil – das erste Spiel läuft!</p>'}
        ${d.titles?.length ? `<div class="spot-tt">${d.titles.map((x) => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div></div>`;
  }
  el.innerHTML = `<div class="gmfx-box">${from}${body}</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), T); setTimeout(() => el.remove(), T + 600);
}
const pvLevelHtml = (lv) => (!lv ? '' : `<div class="pv-lv pvl${lv.l}"><span class="pv-lvb">${icon('trophy')}</span><div><small>Sammler-Rang · ${lv.pts} Punkte</small><b>${esc(lv.name)}</b></div>
  ${lv.next ? `<div class="pv-lvbar"><i style="width:${Math.round(((lv.pts - lv.from) / (lv.next - lv.from)) * 100)}%"></i><small>noch ${lv.next - lv.pts} bis ${esc(lv.nextName)}</small></div>` : '<div class="pv-lvbar max"><small>Höchster Rang</small></div>'}</div>`);
// Vitrine öffnen (Gamemaster-Profilseite, Spieler-Statistik): Übersicht, Klick = Großansicht, ←/→ bzw. Wischen blättert
function pvOpen(v, start = -1) {
  if (!v) return;
  const ov = document.createElement('div'); ov.className = 'rulesov pvov'; document.body.appendChild(ov);
  let cur = start, from = -1; const pos = {}; // from = Übersicht (-1) oder Liste „Wofür?“ (-3), aus der man kam; pos = Scroll-Stelle dort
  const to = (n) => { if (cur < 0) pos[cur] = ov.scrollTop; if (n >= 0 && cur < 0) from = cur === -3 ? -3 : -1; cur = n; draw(); ov.scrollTop = n < 0 ? pos[n] || 0 : 0; };
  const back = () => to(cur >= 0 ? from : -1);
  const draw = () => {
    ov.innerHTML = `<div class="rulescard pvcard"><div class="rules-head">${v.av ? `<span class="avatar face">${avatarSvg(v.av)}</span>` : `<span class="r-mk">${icon('trophy')}</span>`}<div><small>Pokal-Vitrine · ${v.have} von ${v.items.filter((x) => !x.night).length}</small><b>${esc(v.name)}</b></div>${pvLevelHtml(v.level)}
      ${cur !== -1 ? `<button class="ghost" data-pvback>${icon('layout-grid')}Vitrine</button>` : `<button class="ghost" data-pvlist>${icon('circle-help')}Wofür?</button><button class="ghost" data-pvextras>${icon('sparkles')}Extras</button>`}<button class="ghost icon" data-rclose title="${cur !== -1 ? 'Zurück zur Vitrine' : 'Schließen'}">${icon('x')}</button></div>${cur === -3 ? pvListHtml(v) : cur === -2 ? pvExtrasHtml(v) : cur < 0 ? pvGridHtml(v) : pvBigHtml(v, cur)}</div>`;
    const c = ov.querySelector('.pvcard'), fit = () => { // ab der Oberkante verkleinern + selbst mittig setzen (sonst oben Luft, unten abgeschnitten)
      const cs = getComputedStyle(ov), H = ov.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), W = ov.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      c.style.transform = ''; c.style.width = ''; let z = Math.min(1, H / c.offsetHeight, W / c.offsetWidth);
      let best = '';
      for (let i = 0; i < 4 && z < 0.98; i++) { const w = Math.min(2600, Math.round(c.offsetWidth * Math.sqrt(W / c.offsetWidth / (H / c.offsetHeight)))); if (w <= c.offsetWidth + 8) break; c.style.width = w + 'px'; const z2 = Math.min(1, H / c.offsetHeight, W / c.offsetWidth); if (z2 <= z) break; z = z2; best = c.style.width; }
      c.style.width = best; z = Math.min(1, H / c.offsetHeight, W / c.offsetWidth); // zu hoch → breiter legen (mehr Pokale je Reihe), dann erst verkleinern
      ov.style.placeItems = 'start start'; c.style.transformOrigin = 'top left'; c.style.zoom = ''; ov.style.overflowY = 'hidden';
      const ZMIN = 0.82; // nie winzig: lieber im Fenster scrollen (Vitrine ist ein Fenster, keine Spielansicht)
      if (z < ZMIN) { c.style.transform = ''; c.style.width = Math.floor(W / ZMIN) + 'px'; c.style.zoom = ZMIN; c.style.marginTop = '0px'; c.style.marginLeft = '0px'; ov.style.overflowY = 'auto'; return; }
      c.style.transform = z < 1 ? `scale(${z.toFixed(3)})` : ''; c.style.marginTop = Math.max(0, (H - c.offsetHeight * z) / 2) + 'px'; c.style.marginLeft = Math.max(0, (W - c.offsetWidth * z) / 2) + 'px'; };
    fit(); clearTimeout(pvOpen.t); pvOpen.t = setTimeout(fit, 200);
    if (!ov._ro && window.ResizeObserver) { ov._ro = new ResizeObserver(() => ov._fit && ov._fit()); ov._ro.observe(c); }
    ov._fit = fit; if (ov._ro) { ov._ro.disconnect(); ov._ro.observe(c); }
    if (!ov._wr) { ov._wr = () => (ov.isConnected ? ov._fit?.() : removeEventListener('resize', ov._wr)); addEventListener('resize', ov._wr); } // Fenster kleiner/größer → neu anpassen
    pv3dApply(ov, v);
  };
  const go = (d) => { cur = (cur + d + v.items.length) % v.items.length; draw(); };
  const key = (e) => { if (!ov.isConnected) return document.removeEventListener('keydown', key); if (e.key === 'Escape') { if (cur !== -1) back(); else ov.remove(); } else if (cur >= 0 && e.key === 'ArrowLeft') go(-1); else if (cur >= 0 && e.key === 'ArrowRight') go(1); else return; e.preventDefault(); e.stopPropagation(); };
  document.addEventListener('keydown', key, true);
  let sx = null;
  ov.onpointerdown = (e) => { sx = e.target.closest('canvas') ? null : e.clientX; };
  ov.onpointerup = (e) => { if (cur >= 0 && sx !== null && Math.abs(e.clientX - sx) > 50 && !e.target.closest('button')) go(e.clientX < sx ? 1 : -1); sx = null; };
  ov.onclick = (e) => {
    const t = e.target;
    if (t === ov || t.closest('[data-rclose]')) { if (cur !== -1) return back(); ov.remove(); document.removeEventListener('keydown', key, true); return; }
    if (t.closest('[data-pvback]')) return to(-1);
    if (t.closest('[data-pvlist]')) return to(-3);
    if (t.closest('[data-pvextras]')) return to(-2);
    const tu = t.closest('[data-tune]'); if (tu) { try { sfx.tune(tu.dataset.tune); } catch {} if (window.pvHook?.tune && !tu.disabled) window.pvHook.tune(v.name, tu.dataset.tune === v.tune ? '' : tu.dataset.tune).then((nv) => { if (nv) { v = nv; draw(); } }); return; }
    if (t.closest('[data-prestige]')) { window.pvHook?.prestige?.(v.name).then((nv) => { if (nv) { v = nv; cur = -1; draw(); } }); return; }
    const it = t.closest('[data-pvi]'); if (it) return to(+it.dataset.pvi);
    const nav = t.closest('[data-pvgo]'); if (nav) go(+nav.dataset.pvgo);
  };
  draw();
}
// 3D-Pokale (public/trophy3d.js, three.js – erst beim Öffnen der Vitrine geladen); ohne WebGL bleibt die SVG-Zeichnung
function pv3dLoad() {
  if (!pv3dLoad.p) pv3dLoad.p = new Promise((res) => {
    if (window.QPTrophy3D) return res(window.QPTrophy3D);
    const s = document.createElement('script'); s.src = 'app/trophy3d.js?v=8'; s.onload = () => res(window.QPTrophy3D || null); s.onerror = () => res(null); document.head.appendChild(s);
  });
  return pv3dLoad.p;
}
const pv3dIt = (x) => ({ shape: x.shape, tier: x.tier, key: x.ic + (x.secret ? '-s' : ''), secret: !!x.secret, icon: ICONS[x.ic] || ICONS.trophy, name: x.tier >= 0 && !x.hidden ? x.name || '' : '' });
async function pv3dApply(root, v) {
  const T = await pv3dLoad(); if (!T?.ok()) return;
  const t = root.querySelector('.pv-turn[data-pv3d]');
  if (t) { const small = innerWidth < 700 || innerHeight < 560; T.mount(t, pv3dIt(v.items[+t.dataset.pv3d]), small ? { w: 180, h: 240 } : undefined); }
  for (const b of root.querySelectorAll('.pv-it[data-pvi]')) {
    if (!b.isConnected) return;
    const url = await T.thumb(pv3dIt(v.items[+b.dataset.pvi])), s = b.querySelector('svg.pv-svg');
    if (url && s) { const im = new Image(); im.className = 'pv-svg pv-3d'; im.alt = ''; im.src = url; s.replaceWith(im); }
  }
}
async function pvShow(name, start = -1) {
  try { const u = '/api/vitrine?name=' + encodeURIComponent(name); pvOpen(location.pathname.startsWith('/host') && typeof api === 'function' ? await api(u + '&all=1') : await (await fetch(u)).json(), start); } catch {} // Gamemaster: mit Geheimnissen
}
document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-pvopen]'); if (b) { e.preventDefault(); pvShow(b.dataset.pvopen); } });
// Duell-Ansage (Quiznacht): zwei Avatare fliegen rein, „VS“ knallt in die Mitte
function nightFx(d) {
  if (['mercy', 'joker', 'jokerUse', 'spot', 'prestige'].includes(d?.kind)) return gmFxShow(d);
  if (d?.kind === 'entrance') return pvEntranceFx(d);
  if (d?.kind === 'event') return nightEventFx(d);
  if (d?.kind === 'wheel') return wheelFx(d);
  if (d?.kind === 'mission' || d?.kind === 'rivals') return nightNoteFx(d);
  if (d?.kind !== 'duel') return;
  document.querySelector('.duelfx')?.remove();
  const side = (x, cls) => `<div class="dfx-p ${cls}" style="--c:${x.color}"><span class="dfx-av">${x.av ? avatarSvg(x.av) + pvxHtml(x) : ''}</span><b>${nNm(x)}</b></div>`;
  const el = document.createElement('div');
  el.className = 'duelfx';
  el.innerHTML = `<div class="dfx-flash"></div><div class="dfx-title">Duell!</div>
    <div class="dfx-row">${side(d.a, 'l')}<div class="dfx-vs">VS</div>${side(d.b, 'r')}</div>
    <div class="dfx-sub"><b>${esc(d.a.name)}</b> fordert <b>${esc(d.b.name)}</b> heraus – ${d.chal ? `eine Frage, der Schnellste mit der richtigen Antwort klaut ${d.pts} Punkte` : 'wer im nächsten Spiel besser ist, klaut dem anderen 3 Punkte'}</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), 4600);
  setTimeout(() => el.remove(), 5200);
}

// Ereignis-Ansage (Joker-Abend): Walze läuft durch alle Ereignisse und bleibt beim gezogenen stehen
function nightEventFx(d) {
  document.querySelector('.evfx')?.remove();
  const el = document.createElement('div'); el.className = 'evfx';
  const reel = [...d.pool.filter((t) => t !== d.ev.t).sort(() => Math.random() - 0.5), ...d.pool.filter((t) => t !== d.ev.t).sort(() => Math.random() - 0.5)].slice(0, 12).concat(d.ev.t);
  const res = d.res?.length ? `<div class="evres">${d.res.map((r) => `<span class="${r.d > 0 ? 'up' : 'down'}"><b>${esc(r.name)}</b>${r.d > 0 ? '+' : '−'}${Math.abs(r.d)}</span>`).join('')}</div>` : d.names?.length ? `<div class="evres"><span class="up"><b>${esc(d.names.join(', '))}</b></span></div>` : '';
  el.innerHTML = `<div class="dfx-flash"></div><div class="evbox"><div class="evtitle">${icon(d.head ? 'dices' : 'sparkles')}${esc(d.head || 'Ereignis!')}</div>
    <div class="evreel"><div class="evstrip" style="--n:${reel.length}">${reel.map((t) => `<b>${esc(t)}</b>`).join('')}</div></div>
    <div class="evinfo"><span class="evic">${icon(d.ev.ic)}</span><p>${esc(d.ev.d)}</p>${res}</div></div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('done'), 2300);
  setTimeout(() => el.classList.add('out'), 8200);
  setTimeout(() => el.remove(), 8800);
}
const nightEvHtml = (n) => n.evNext ? `<div class="nnextv ev">${icon(n.evNext.ic)}${esc(n.evNext.t)}<small>${esc(n.evNext.d)}</small></div>` : '';

// ---------- WLAM (Bluff) ----------
const isL = (s) => s.settings?.mode === 'wlam';
const lInitials = (n) => esc(String(n || '?').slice(0, 2).toUpperCase());
function renderLTop(s) {
  const l = s.l; if (!l) return '';
  const phase = { lwait: 'Gleich geht\'s los', lwrite: 'Antwort erfinden', lreveal: 'Antworten', lvote: 'Abstimmung', lresult: 'Auflösung' }[s.state] || '';
  return frameTop(s, 'eye-off', 'WL', 'AM', { chip: phase ? ftChip('Phase', phase) : '' });
}
function renderLStage(s, { role = 'board', peek = true } = {}) {
  const l = s.l; if (!l) return '';
  const n = s.teams.length, team = (id) => teamById(s, s.teams.find((t) => t.members.some((m) => m.id === id))?.id);
  if (s.state === 'lwait' && role !== 'host') return `<div class="l-stage"><div class="m-q wait"><small>Frage ${l.idx + 1}</small><b>kommt gleich …</b><span class="m-pts">Erfinde eine Antwort, die alle glauben</span></div></div>`;
  const q = `<div class="m-q"><b>${esc(l.question)}</b></div>`;
  const sol = role === 'host' && l.answer ? hostAnswer(l.answer, peek, 'Richtige Antwort') : '';
  if (s.state === 'lwait') return `<div class="l-stage">${q}<div class="m-under"><div class="m-status">Noch verdeckt – erst beim Start sehen alle die Frage</div>${sol}</div></div>`;
  if (s.state === 'lwrite') {
    const fk = role === 'host' && l.fakes?.length ? `<div class="l-fakes">${l.fakes.map((x) => `<span><b>${esc(x.name)}:</b> ${peek ? esc(x.text) : '•••'}</span>`).join('')}</div>` : '';
    return `<div class="l-stage">${q}${timerHtml()}<div class="m-under"><div class="m-status ${l.submitted.length >= n && n ? 'all' : ''}"><b>${l.submitted.length}</b> von <b>${n}</b> haben abgegeben</div>${sol}</div>${fk}</div>`;
  }
  const cards = l.list.map((e) => {
    const vot = e.voters?.length ? `<span class="l-vot">${e.voters.map((v) => `<i style="--c:${team(v.id)?.color || '#888'}" title="${esc(v.name)}">${lInitials(v.name)}</i>`).join('')}</span>` : '';
    const aut = e.authors ? (e.correct ? '<span class="l-aut ok">' + icon('check') + '</span>' : `<span class="l-aut">${e.authors.map((a) => `<i style="--c:${team(a.id)?.color || '#888'}" title="${esc(a.name)}">${lInitials(a.name)}</i>`).join('')}</span>`) : '';
    const strike = role === 'host' && s.state === 'lreveal' && !e.correct ? `<button class="ghost icon sm l-strike" data-lstrike="${e.id}" title="Antwort streichen (zu ähnlich / zu richtig)">${icon('x')}</button>` : '';
    const hostTag = role === 'host' && s.state !== 'lresult' ? (e.correct ? (peek ? '<small class="l-tag ok">richtig</small>' : '') : `<small class="l-tag">${e.authors ? e.authors.map((a) => esc(a.name)).join(', ') : ''}</small>`) : '';
    return `<div class="l-card ${e.hidden ? 'hidden' : ''} ${e.correct === true && (s.state === 'lresult' || s.state === 'end') ? 'right' : ''} ${e.correct === false ? 'fake' : ''}">${aut}<span class="l-txt">${esc(e.text)}</span>${hostTag}${vot}${strike}</div>`;
  }).join('');
  const status = s.state === 'lreveal' ? `<div class="m-status">${l.shown} von ${l.count} Antworten eingeblendet</div>`
    : s.state === 'lvote' ? `<div class="m-status ${l.voted.length >= n && n ? 'all' : ''}"><b>${l.voted.length}</b> von <b>${n}</b> haben abgestimmt</div>`
    : `<div class="m-status">${l.authorsShown >= l.count ? 'Alle Autoren aufgedeckt' : `Autoren: ${l.authorsShown} von ${l.count}`}</div>`;
  const tr = role === 'host' && l.tooRight?.length ? `<div class="l-note">${icon('sparkles')}Zu nah an der richtigen Antwort (zählt nicht): ${l.tooRight.map(esc).join(', ')}</div>` : '';
  return `<div class="l-stage">${q}<div class="l-cards n${Math.min(8, l.list.length)}">${cards}</div><div class="m-under">${status}${sol}</div>${tr}</div>`;
}
// Spielerkarten: rotes Brief-Symbol = abgegeben (links oben), blauer Haken = abgestimmt (rechts oben), danach Punkte
function lCardExtra(s) {
  return (t) => {
    const pid = t.members?.[0]?.id; if (!pid || !s.l) return '';
    const d = s.l.delta?.[pid];
    return `${s.state === 'lwrite' && s.l.submitted.includes(pid) ? `<div class="l-sub">${icon('mail')}</div>` : ''}${s.state === 'lvote' && s.l.voted.includes(pid) ? `<div class="m-mark in l-voted">${icon('check')}</div>` : ''}${d ? `<div class="m-delta plus">+${d}</div>` : ''}`;
  };
}

// ---------- Top 100 ----------
const isT = (s) => s.settings?.mode === 'top100';
function renderTTop(s) {
  const t = s.t; if (!t) return '';
  return frameTop(s, 'crown', 'Top ', '100', { chip: ftChip(esc(t.unit || 'Liste'), esc(t.title)) });
}
// Raster: Platz-Nummern; Treffer in Teamfarbe mit Namen (und Bild), am Rundenende alles
function renderTGrid(s, { role = 'board', peek = true } = {}) {
  const t = s.t, end = ['tend', 'tresult'].includes(s.state);
  const cols = t.cells.length > 60 ? 10 : t.cells.length > 30 ? 6 : 5;
  return `<div class="t-grid" style="--cols:${cols}">${t.cells.map((c) => {
    const tm = c.tid ? teamById(s, c.tid) : null;
    const showName = c.name && (!c.hostOnly || peek);
    const pickable = role === 'host' && s.state === 'tplay' && t.input === 'host';
    return `<div class="t-cell ${tm ? 'hit' : end ? 'open' : ''} ${c.hostOnly ? 'hostonly' : ''} ${pickable ? 'pick' : ''}" ${pickable ? `data-tpick="${c.n - 1}" title="${esc(c.name || '')} – als Antwort eintragen"` : ''} style="${tm ? `--c:${tm.color}` : ''}"><b>${c.n}</b>${showName ? `<span class="${c.name.length > 22 ? 'xl' : c.name.length > 14 ? 'l' : ''}">${c.image && !c.hostOnly ? `<img src="${esc(c.image)}" alt="" loading="lazy">` : ''}<em>${esc(c.name)}</em></span>` : ''}${end && c.info ? `<small>${esc(c.info)}</small>` : ''}</div>`;
  }).join('')}</div>`;
}
function tLastHtml(s) {
  const l = s.t.last; if (!l) return '<div class="t-last idle" aria-hidden="true"><span class="t-team">&nbsp;</span><span class="t-res">&nbsp;</span></div>'; // Platz von Anfang an freihalten – sonst rutscht nach der ersten Antwort alles nach unten
  const tm = teamById(s, l.tid);
  const res = l.skip ? `${esc(l.text)} – Versuch weg` : l.place == null ? 'nicht auf der Liste' : l.dup ? `#${l.place + 1} ${esc(l.name)} – schon vergeben` : `#${l.place + 1} ${esc(l.name)} = <b>${l.place + 1} Punkt${l.place ? 'e' : ''}</b>`;
  return `<div class="t-last ${l.place != null && !l.dup ? 'ok' : 'miss'}" style="--c:${tm?.color || '#888'}"><span class="t-team">${esc(tm?.name || '')}</span>${l.skip ? '' : `<span class="t-txt">„${esc(l.text)}“</span>`}<span class="t-res">${icon(l.place != null && !l.dup ? 'check' : 'x')}${res}</span></div>`;
}
// Teamkarten: Runden-Punkte, Gesamt, übrige Versuche (Punkte-Reihe), wer dran ist
function tCardExtra(s) {
  return (tm) => {
    const t = s.t; if (!t) return '';
    const left = t.left[tm.id] ?? 0;
    return `${t.turn === tm.id && s.state === 'tplay' ? '<div class="t-dran">dran</div>' : ''}<div class="t-info"><span>Runde <b>${t.pts[tm.id] ?? 0}</b></span><span class="t-tries">${Array.from({ length: t.tries }, (_, i) => `<i class="${i < left ? 'on' : ''}"></i>`).join('')}</span></div>`;
  };
}
function renderTResult(s) {
  const t = s.t; if (!t.result) return '';
  return `<div class="t-result"><div class="banner"><small>${esc(t.title)}</small>Ergebnis</div><div class="t-rows">${t.result.map((r) => { const tm = teamById(s, r.tid); return `<div class="t-row" style="--c:${tm?.color}"><span class="nrank">${r.place}</span>${avatar(tm, 'lg')}<span class="nname"><b>${esc(tm?.name || '')}</b>${!s.settings.solo && tm?.members.length ? `<small>${tm.members.map((m) => esc(m.name)).join(', ')}</small>` : ''}</span>
    <span class="t-k"><small>Punkte</small><b>${r.pts}</b></span><span class="t-k"><small>Aufgedeckt</small><b>${r.found}</b></span><span class="t-k"><small>Versuche</small><b>${r.used}/${t.tries}</b></span><span class="t-k award"><small>Wertung</small><b>+${r.award}</b></span></div>`; }).join('')}</div></div>`;
}

// ---------- Spielerklärung („?“) ----------
// Kurze Regeln je Spielart – auf der Anzeige einblendbar (Gamemaster) und am Handy nachlesbar.
function rulesFor(s) {
  const st = s.settings || {}, n = s.night;
  if (isNight(s)) return { title: 'Quiznacht', icon: 'trophy', lines: [
    'Mehrere Spiele hintereinander – ihr bleibt den ganzen Abend in derselben Lobby.',
    'Jedes Spiel bringt Platzierungspunkte: 1. Platz 10 · 2. Platz 8 · 3. Platz 6 · dann 5, 4, 3, 2, 1.',
    n?.teams ? 'Ihr spielt in Teams: bei Einzelspielen zählen die Punkte aller Teammitglieder zusammen.' : 'Jeder spielt für sich.',
    n?.opts?.lastPicks ? 'Wer gerade Letzter ist, darf am Handy die nächste Spielart wählen – die Fragen wählt der Gamemaster.' : '',
    n?.opts?.jokers ? 'Abend-Joker (jeder einmal, einer pro Spiel): Doppelt · Schutzschild · Duell (3 Punkte klauen) · Wette (+3) · Wunschspiel.' : '',
    n?.opts?.bounty ? 'Kopfgeld: Wer in einem Spiel besser ist als der Führende, bekommt +2.' : '',
    n?.opts?.events ? 'Ereignisse: Zwischen den Spielen kann ein Zufalls-Ereignis kommen – Robin Hood, Glückspilz, Steuerreform, Siegprämie, Rote Laterne, Underdog …' : '',
    'Zwischendurch gibt es Schätzfragen (+3) – und am Ende ein Finale mit Awards.' ].filter(Boolean) };
  const mode = st.mode;
  const R = {
    classic: ['Spielbrett', 'layout-grid', ['Die Teams sind reihum dran und wählen ein Feld – je höher der Wert, desto schwerer.', 'Antwortet laut: richtig gibt die Punkte des Feldes' + (st.negative ? ', falsch zieht sie ab.' : '.'), 'Daily Double: Das Team setzt einen Einsatz und spielt allein.', 'Im Finale setzt jedes Team Punkte – richtig gewinnt den Einsatz, falsch verliert ihn.']],
    buzzer: ['Spielbrett mit Buzzer', 'bell', ['Ein Feld wird gewählt, die Frage erscheint.', 'Wer zuerst buzzert, antwortet laut. Richtig = Punkte des Feldes' + (st.negative ? ', falsch = Abzug' : '') + ' – dann dürfen die anderen nochmal buzzern.', 'Am PC ist die Leertaste der Buzzer.', 'Daily Double: Einsatz setzen und allein antworten. Im Finale setzt jeder Punkte.']],
    all: ['Spielbrett – alle antworten', 'type', ['Ein Feld wird gewählt – jedes Team antwortet am eigenen Gerät.', 'Multiple Choice wird automatisch gewertet, freie Antworten wertet der Gamemaster.', 'Richtig = Punkte des Feldes' + (st.negative ? ', falsch = Abzug.' : '.')]],
    ...(st.dBig ? { duemmste: ['Der Dümmste fliegt', 'skull', [`Alle bekommen dieselbe Frage und tippen ihre Antwort (${st.dbTime || 20} Sekunden). Nichts getippt zählt als falsch.`, 'Danach sieht man nur die falschen Antworten – mit Namen.', `Nach ${st.dbQ || 4} Fragen stimmen alle ab, wer am dümmsten war – auch wer schon raus ist.`, `Mehrere können gleichzeitig ein Leben verlieren (jeder hat ${st.lives || 3}). Ohne Leben fliegt man raus.`, st.dbFinal ? `Sind nur noch ${st.dbFinal} übrig, geht es im Finale reihum weiter: laut antworten!` : 'Wer als Letzter übrig bleibt, gewinnt.']] } : { duemmste: ['Der Dümmste fliegt', 'skull', [`Eine Runde dauert ${Math.round((st.roundTime || 180) / 60 * 10) / 10} Minuten: Reihum bekommt jeder eine Frage und antwortet laut.`, 'Ist die Zeit um, darf der Letzte noch antworten – dann stimmen alle ab, wer am dümmsten war.', `Die meisten Stimmen kosten ein Leben (jeder hat ${st.lives || 3}). Ohne Leben fliegt man raus.`, 'Wer als Letzter übrig bleibt, gewinnt.']] }),
    werbinich: ['Wer bin ich?', 'circle-help', ['Jeder bekommt geheim eine Person – die anderen sehen sie am Handy, du selbst nicht.', 'Wer dran ist, stellt Ja/Nein-Fragen. ' + (st.wRule === 'eine' ? 'Nach jeder Frage ist der Nächste dran.' : 'Bei „Ja“ darfst du weiterfragen, bei „Nein“ ist der Nächste dran.'), 'Wer seine Person zuerst errät, gewinnt – bei Gleichstand zählen weniger Fragen.']],
    hints: ['4 Hints', 'flag', ['Alle 10 Sekunden wird ein neuer Hinweis aufgedeckt – insgesamt 4.', 'Wer es weiß, buzzert: nach Hinweis 1 gibt es 4 Punkte, nach Hinweis 4 nur noch 1.', 'Buzzern hält das Aufdecken an. Falsch kostet genauso viele Punkte – und du bist für die Runde raus.', 'Wer nach dir buzzert, steht in der Schlange und ist als Nächstes dran.']],
    speed: ['Wer checkt\'s am schnellsten?', 'zap', ['Ein Bild ist erst stark verschwommen und wird immer schärfer.', 'Wer es erkennt, buzzert: früh gibt es 5 Punkte, dann 3, 2 und 1.', 'Buzzern hält das Bild an. Falsch kostet genauso viele Punkte – und du bist für die Runde raus.']],
    puzzle: ['Bilder-Puzzle', 'layout-grid', ['Ein Bild liegt unter vielen Kacheln – nach und nach verschwindet eine nach der anderen.', 'Wer es erkennt, buzzert: früh gibt es 5 Punkte, dann 3, 2 und 1.', 'Buzzern hält das Aufdecken an. Falsch kostet genauso viele Punkte – und du bist für die Runde raus.']],
    turnier: ['Turnier', 'swords', ['K.-o.-System: Immer zwei spielen ein Duell, der Turnierbaum wird ausgelost.', `Gemischte Fragen – Wissensfrage, Schätzfrage, Bild erkennen, Blitz-Duell. Wer zuerst ${st.kTarget || 3} Punkte hat, kommt weiter.`, 'Wissensfrage + Bild: der Schnellere mit der richtigen Antwort holt den Punkt. Schätzfrage: wer näher dran ist. Blitz: wer in 20 s mehr richtig hat.', 'Wer gerade nicht spielt, tippt am Handy auf den Sieger – die meisten richtigen Tipps = „Bester Tipper“.']],
    idiot: ['Idiotentest', 'lightbulb', ['Fangfragen für alle gleichzeitig – nur wenige Sekunden Zeit, Antwort ist endgültig.', 'Bei A–D ist eine Antwort die Falle (die naheliegende, aber falsche). Richtig = 2 Punkte, der Schnellste mit der richtigen Antwort +1.', 'Bei Zahlen-Fragen: genau richtig = 3, sonst am nächsten dran = 2 (aber nur, wenn näher an der Lösung als an der Falle). Wer genau die Fallen-Zahl tippt, tappt rein.', 'Wer in eine Falle tappt, landet auf der Idioten-Liste – am Ende gibt es den „Idiot des Spiels“.']],
    blitz: ['Blitzrunde', 'zap', ['Alle spielen gleichzeitig, jeder bekommt eigene Fragen.', 'In der Zeit so viele wie möglich beantworten: richtig = +1, falsch = −1 und 1,5 s Pause (Raten lohnt sich nicht).', 'Mehrere Durchgänge – wer am Ende die meisten Punkte hat, gewinnt.']],
    wwm: ['Wer wird Millionär?', 'trophy', ['Alle beantworten jede Frage am Handy (A–D) und loggen ein.', 'Frage 1 bringt 1 Punkt, Frage 2 zwei Punkte usw. – die Fragen werden schwerer.', 'Jeder hat 3 Joker (je einmal): 50:50 · Spy (sieht die Antworten der anderen) · Risk (richtig doppelt, falsch Abzug).', 'Pro Frage bekommt nur einer einen Joker – wer zuerst tippt.']],
    wlam: ['WLAM', 'eye-off', ['Die Frage erscheint erst, wenn die Zeit läuft.', 'Erfinde eine Antwort, die glaubhaft klingt – aber falsch ist – und gib sie am Handy ab.', 'Dann werden alle Antworten gezeigt (die echte ist dabei). Tippe auf die, die du für echt hältst – deine eigene ist gesperrt.', 'Punkte: +1 für die echte Antwort, +1 für jeden, der auf deine Lüge reinfällt.']],
    song: ['Song erraten', 'music', ['Ein Song wird in 5 Stufen angespielt: 0,1 s, 0,5 s, 1 s, 3 s, 5 s.', 'Alle tippen gleichzeitig am Handy – beim Tippen kommen Vorschläge.', 'Mit „Einloggen“ ist die Antwort fest. Punkte = Stufe beim Einloggen: Stufe 1 = 5 Punkte … Stufe 5 = 1 Punkt.', 'Falsch eingeloggt kostet genauso viele Punkte – lieber noch eine Stufe warten, wenn du unsicher bist.', 'Es zählt der Titel oder der Interpret. Wer beides tippt, muss beides richtig haben. Tippfehler sind egal.']],
    slf: ['Stadt-Land-Fluss', 'globe', ['Ein Buchstabe wird gezogen – zu jeder Kategorie brauchst du ein Wort mit diesem Anfangsbuchstaben.', 'Alle tippen gleichzeitig am Handy. Wer alles ausgefüllt hat, kann „Stopp“ drücken – dann haben alle noch 5 Sekunden.', 'Danach wird geprüft: Leere Felder und falsche Anfangsbuchstaben zählen nicht. Am Handy kannst du gegen Antworten der anderen Einspruch erheben, der Gamemaster entscheidet.', 'Punkte je Kategorie: 20, wenn nur du etwas Gültiges hast · 10 für eine eigene Antwort · 5, wenn jemand dasselbe hat.']],
    mehr: ['Mehr oder weniger', 'arrow-up-down', ['Links steht etwas mit seiner Zahl, rechts etwas Neues – die Zahl ist verdeckt.', 'Alle tippen gleichzeitig am Handy: hat das Rechte mehr oder weniger? Getippt ist getippt.', 'Richtig = 1 Punkt, der Schnellste mit richtigem Tipp bekommt +1 extra.', 'Dann rutscht das Rechte nach links – und es geht weiter.']],
    top100: ['Top 100', 'crown', ['Gesucht sind Begriffe einer Rangliste mit bis zu 100 Plätzen.', 'Reihum nennt ' + (st.solo ? 'jeder' : 'jedes Team') + ' einen Begriff' + (st.tInput === 'player' ? ' (am Handy tippen).' : ' – laut sagen, der Gamemaster trägt ihn ein.'), 'Treffer bringt so viele Punkte wie der Platz: Platz 89 = 89 Punkte. Also möglichst weit hinten suchen!', `Jede Antwort kostet einen Versuch (${st.tTries || 10} pro Runde), falsche kosten keine Punkte.`, 'Rundenwertung: das beste Team bekommt so viele Punkte, wie es Teams gibt, das letzte 1.']],
  };
  const r = R[mode] || R.buzzer;
  return { title: r[0], icon: r[1], lines: r[2] };
}
function rulesHtml(s, { close = false } = {}) {
  const r = rulesFor(s);
  return `<div class="rulescard"><div class="rules-head"><span class="r-mk">${icon(r.icon)}</span><div><small>So geht's</small><b>${esc(r.title)}</b></div>${close ? `<button class="ghost icon" data-rclose title="Schließen">${icon('x')}</button>` : ''}</div>
    <ol>${r.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ol></div>`;
}

// ---------- Mein Profil: Statistik, Erfolge, Saison (Spieler-Seite + Profil-Seite am PC) ----------
const PROF_MODE_TXT = { board: 'Spielbrett', duemmste: 'Der Dümmste fliegt', werbinich: 'Wer bin ich?', hints: '4 Hints', speed: 'Wer checkt\'s', puzzle: 'Bilder-Puzzle', blitz: 'Blitzrunde', idiot: 'Idiotentest', turnier: 'Turnier', wwm: 'Millionär', wlam: 'WLAM', top100: 'Top 100', song: 'Song erraten', mehr: 'Mehr oder weniger', slf: 'Stadt-Land-Fluss' };
// Negative Titel (gleiche Liste wie NEG_TITLES in server.js) werden rot mit Totenkopf gezeigt
const NEG_TITLES = new Set(['Schwarzer Peter', 'Ewiger Fast-Sieger', 'Ewiger Herausforderer', 'Fallen-Profi', 'Rote Laterne', 'Kreativ-Antworter', 'Mehr Glück als Verstand', 'Fachidiot', 'Ewiger Gast', 'Pechvogel vom Dienst', 'Kellerkind', 'Falsch abgebogen', 'Nie auf dem Treppchen']);
const titleTag = (t) => `<em class="ptitle ${NEG_TITLES.has(t) ? 'neg' : ''}">${icon(NEG_TITLES.has(t) ? 'skull' : 'medal')}${esc(t)}</em>`;
// Jahresrückblick („Dein Quiz-Jahr“) als Karte und als Bild zum Teilen
function yearHtml(st) {
  const y = st.year; if (!y) return '';
  const tile = (v, l) => `<div class="st-t"><b>${v}</b><small>${l}</small></div>`;
  return `<div class="st-year"><small>${icon('calendar')} Dein Quiz-Jahr ${y.year}</small><div class="st-grid">${tile(y.games, 'Spiele')}${tile(y.wins, 'Siege')}${tile(y.podium, 'Podest')}${tile(y.nightWins, 'Quiznacht-Siege')}${tile(y.streak, 'Siege in Folge')}${tile(y.rank ? y.rank + '.' : '–', `Platz von ${y.of}`)}</div>
    <div class="st-line">${y.fav ? `<span>${icon('heart')}Lieblingsspiel: <b>${esc(PROF_MODE_TXT[y.fav[0]] || y.fav[0])}</b></span>` : ''}${y.month ? `<span>${icon('star')}Bester Monat: <b>${esc(y.month[0])}</b></span>` : ''}${y.rival ? `<span>${icon('swords')}Rivale: <b>${esc(y.rival.name)}</b> (${y.rival.w}:${y.rival.l})</span>` : ''}</div>
    <button class="ghost sm" data-yearpng>${icon('download')}Als Bild speichern</button></div>`;
}
async function yearPng(st) {
  const y = st.year, W = 1080, H = 1350, X = (t) => esc(String(t ?? ''));
  const f = await resFonts().catch(() => ({})) || {};
  const tiles = [[y.games, 'Spiele'], [y.wins, 'Siege'], [y.podium, 'Podestplätze'], [y.nightWins, 'Quiznacht-Siege'], [y.streak, 'Siege in Folge'], [y.rank ? y.rank + '.' : '–', 'in der Jahreswertung']];
  const lines = [y.fav && ['Lieblingsspiel', PROF_MODE_TXT[y.fav[0]] || y.fav[0]], y.best && ['Am stärksten', PROF_MODE_TXT[y.best[0]] || y.best[0]], y.month && ['Bester Monat', y.month[0]], y.rival && ['Rivale', `${y.rival.name} (${y.rival.w}:${y.rival.l})`], st.title && ['Titel', st.title]].filter(Boolean);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><style>@font-face{font-family:QD;src:url(data:font/woff2;base64,${f.display || ''})}@font-face{font-family:QL;src:url(data:font/woff2;base64,${f.label || ''})}</style>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2160"/><stop offset="1" stop-color="#08071a"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/><text x="70" y="120" font-family="QL" font-size="34" fill="#aaa6d6" letter-spacing="6">QUIZ PARTY · DEIN JAHR</text>
    <text x="70" y="250" font-family="QD" font-size="150" font-style="italic" fill="#ffd23f">${y.year}</text>
    ${st.av ? avatarSvg(st.av).replace('<svg ', `<svg x="${W - 330}" y="90" width="250" height="250" `) : ''}
    <text x="70" y="340" font-family="QD" font-size="76" font-style="italic" fill="#fff">${X(String(st.name).toUpperCase())}</text>
    ${tiles.map(([v, l], i) => { const x = 70 + (i % 3) * 320, yy = 420 + Math.floor(i / 3) * 230; return `<rect x="${x}" y="${yy}" width="290" height="200" fill="#1c1850"/><text x="${x + 145}" y="${yy + 120}" text-anchor="middle" font-family="QD" font-size="96" fill="#fff">${X(v)}</text><text x="${x + 145}" y="${yy + 170}" text-anchor="middle" font-family="QL" font-size="28" fill="#aaa6d6">${X(l)}</text>`; }).join('')}
    ${lines.map(([a, b], i) => `<text x="70" y="${950 + i * 70}" font-family="QL" font-size="30" fill="#aaa6d6">${X(a.toUpperCase())}</text><text x="440" y="${950 + i * 70}" font-family="QD" font-size="44" fill="#fff">${X(b)}</text>`).join('')}
  </svg>`;
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('Bild ließ sich nicht zeichnen')); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(img, 0, 0);
  const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `Quiz-Jahr ${y.year} – ${st.name}.png`.replace(/[\\/:*?"<>|]+/g, ''); document.body.appendChild(a); a.click(); a.remove();
}
document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-yearpng]'); if (b && window.qpStats) yearPng(window.qpStats).catch((er) => typeof toast === 'function' && toast(er.message)); });
// Eigene Titel mit Schaltern (Spieler: nur ein/aus; Gamemaster: zusätzlich vergeben/entziehen – siehe host.html)
// Titel in Kategorien (Kategorie kommt vom Server: titleCat)
const TT_CATS = [['sieg', 'Siege & Ruhm', 'trophy'], ['nacht', 'Quiznacht', 'timer'], ['art', 'Spielarten', 'gamepad-2'], ['award', 'Awards', 'medal'], ['fun', 'Lustig & Pech', 'skull'], ['sammel', 'Sammler', 'sparkles'], ['geheim', 'Geheim', 'lock'], ['extra', 'Eigene', 'pencil']];
function ttGroup(list, row) {
  return TT_CATS.map(([k, n, ic]) => { const l = list.filter((x) => (x.cat || 'extra') === k); return l.length ? `<div class="ttgrp" data-cat="${k}"><h5 class="ttcat">${icon(ic)}${n}<small>${l.length}</small></h5>${l.map(row).join('')}</div>` : ''; }).join('');
}
// Knöpfe zum Filtern nach Kategorie (wirkt auf alle .ttgrp im selben Fenster)
function ttChips(list) {
  const cats = TT_CATS.filter(([k]) => list.some((x) => (x.cat || 'extra') === k));
  return cats.length > 1 ? `<div class="ttchips"><button class="on" data-ttcat="">Alle</button>${cats.map(([k, n, ic]) => `<button data-ttcat="${k}">${icon(ic)}${n}</button>`).join('')}</div>` : '';
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-ttcat]'); if (!b) return; e.preventDefault(); const box = b.closest('.rulescard, .pairbox, .card') || document;
  box.querySelectorAll('[data-ttcat]').forEach((x) => x.classList.toggle('on', x.dataset.ttcat === b.dataset.ttcat)); box.querySelectorAll('.ttgrp').forEach((g) => g.classList.toggle('off', !!b.dataset.ttcat && g.dataset.cat !== b.dataset.ttcat)); });
function myTitlesHtml(list, { edit = false } = {}) {
  if (!list?.length) return '<p class="muted" style="margin:6px 0">Noch keine Titel – spiel weiter, die kommen von selbst.</p>';
  return `<div class="mytt">${ttGroup(list, (x) => `<label class="mytt-row ${x.on ? 'on' : ''} ${x.neg ? 'neg' : ''}"><span class="r-mk">${icon(x.ic || 'medal')}</span><span><b>${esc(x.label || x.t)}</b><small>${esc(x.how || '')}${x.custom ? '' : x.earned ? ' · verdient' : ' · vom Gamemaster vergeben'}</small></span>
    <button type="button" class="mytt-main ${x.main ? 'on' : ''}" data-tmain="${esc(x.t)}" title="Diesen Titel neben dem Namen zeigen">${icon(x.main ? 'check' : 'user')}${x.main ? 'Neben dem Namen' : 'Neben Namen zeigen'}</button><input type="checkbox" data-tt="${esc(x.t)}" ${x.on ? 'checked' : ''} ${edit ? '' : ''}><i class="mytt-sw"></i></label>`)}</div>`;
}
// Titel-Übersicht: was es gibt, wie man ihn bekommt, wer ihn gerade hat
function titlesHtml(list, me, prog) {
  if (!list?.length) return '';
  return `${ttChips(list)}<div class="ttl-list">${ttGroup(list, (x) => `<div class="ttl ${x.who.some((w) => w.name === me) ? 'mine' : ''} ${x.neg ? 'neg' : ''} ${x.secret ? 'secret' : ''}"><span class="r-mk">${icon(x.ic)}</span><div><b>${esc(x.t)}</b><small>${esc(x.how)}</small>${prog?.[x.t] ? `<small class="ttl-prog">Dein Stand: ${esc(prog[x.t])}</small>` : ''}
    <div class="ttl-who">${x.who.length ? x.who.map((w) => `<span>${w.av ? `<span class="avatar sm face">${avatarSvg(w.av)}</span>` : ''}${esc(w.name)}${w.t ? ` <i>„${esc(w.t)}“</i>` : ''}</span>`).join('') : '<em>hat gerade niemand eingeschaltet</em>'}</div>${x.also?.length ? `<div class="ttl-also">Hat ihn, aber ausgeschaltet: ${x.also.map((w) => `<span>${esc(w.name)}</span>`).join(', ')}</div>` : ''}</div></div>`)}</div>`;
}
// Quiz-Taler-Shop (1.77): Guthaben, wie man verdient, Artikel nach Art
function shopHtml(sh) {
  const kinds = [...new Set(sh.items.map((x) => x.kind))];
  const prev = (x) => `<span class="shop-prev"><span class="avatar md face">${avatarSvg({ s: 0, c: 5, e: 1, m: 1, h: 0 })}${pvxHtml({ pvl: { x: [x.k] } })}</span></span>`;
  const look = (x) => (x.k === 's-p-iss' ? prev(x) : SHOP_SETS[x.k] ? `<span class="shop-prev shop-set"><span class="avatar md face">${avatarSvg({ s: 0, c: 5, ...SHOP_SETS[x.k] })}</span></span>` : /^s-(snow|hearts|notes|bubbles|orbit|fireflies|bolts|pixels|leaves|r-|a-|p-)/.test(x.k) ? prev(x) : x.k.startsWith('s-n-') ? `<span class="shop-prev"><b class="shn-${x.k.slice(4)}">Name</b></span>` : `<span class="shop-ic">${icon(x.ic)}</span>`);
  return `<div class="shop-head"><span class="shop-bal">${icon('coins')}<b>${nfmt(sh.bal)}</b><small>Quiz-Taler</small></span><span class="shop-how"><small>So verdienst du Taler</small>${sh.rates.map((r) => `<span><b>+${r.v}</b> ${esc(r.t)}</span>`).join('')}</span></div>
    <p class="shop-note">Nur hier zu haben – je Art ist eins aktiv, Gekauftes kannst du jederzeit umschalten.</p>
    ${kinds.map((k) => `<div class="shop-kind"><small>${esc(k)}</small><div class="shop-grid">${sh.items.filter((x) => x.kind === k).map((x) => `<div class="shop-it ${x.on ? 'on' : x.own ? 'own' : sh.bal >= x.price ? 'can' : 'no'}">${look(x)}<span class="shop-tx"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></span>${x.own && x.set ? `<span class="shop-st">${icon('check')}Gekauft</span>` : x.own ? `<button class="sm ${x.on ? 'primary' : ''}" data-shopuse="${x.k}">${x.on ? `${icon('check')}Aktiv` : 'Benutzen'}</button>` : `<button class="sm ${sh.bal >= x.price ? 'primary' : ''}" data-shopbuy="${x.k}" ${sh.bal >= x.price ? '' : 'disabled'}>${icon('coins')}${nfmt(x.price)}</button>`}${x.k.startsWith('s-snd-') ? `<button class="sm ghost icon" data-shoptry="${x.k.slice(6)}" title="Anhören">${icon('volume-2')}</button>` : ''}</div>`).join('')}</div></div>`).join('')}`;
}
document.addEventListener('click', async (e) => {
  const tr = e.target.closest('[data-shoptry]'); if (tr) { try { sfx['sh' + tr.dataset.shoptry]?.(); } catch {} return; }
  const b = e.target.closest('[data-shopbuy], [data-shopuse]'); if (!b || b.disabled) return; const box = b.closest('.st-shop'); if (!box || !window.shopHook) return;
  b.disabled = true; const r = await window.shopHook(box.dataset.shopname, b.dataset.shopbuy || b.dataset.shopuse, !!b.dataset.shopuse);
  if (r?.shop) { box.innerHTML = shopHtml(r.shop); const t = box.closest('.statcard')?.querySelector('[data-sttab="shop"] i'); if (t) t.textContent = nfmt(r.shop.bal); } else b.disabled = false;
});
function statsHtml(st, { close = false, guest = false } = {}) {
  if (!st) return `<div class="rulescard statcard"><div class="rules-head"><span class="r-mk">${icon('star')}</span><div><small>Mein Profil</small><b>Noch keine Statistik</b></div>${close ? `<button class="ghost icon" data-rclose title="Schließen">${icon('x')}</button>` : ''}</div><p class="muted">Nach deinem ersten fertigen Spiel steht hier deine Statistik.</p></div>`;
  const tile = (v, l) => `<div class="st-t"><b>${v}</b><small>${l}</small></div>`;
  const top = (o) => Object.entries(o || {}).sort((a, b) => b[1] - a[1])[0];
  const fav = top(st.modes), best = top(st.modeWins), on = st.achv.filter((a) => a.on).length;
  window.qpStats = st;
  const tabs = !!(st.myTitles || st.titles?.length), nOn = (st.myTitles || []).filter((x) => x.on).length;
  const since = st.since ? new Date(st.since).toLocaleDateString('de-AT', { month: 'long', year: 'numeric' }) : '';
  return `<div class="rulescard statcard"><div class="rules-head">${st.av ? `<span class="avatar xl face">${avatarSvg(st.av)}</span>` : `<span class="r-mk">${icon('star')}</span>`}<div><small>${st.acc ? `${icon('lock')} Account` : 'Gast-Profil'}${since ? ` · dabei seit ${since}` : ''}</small><b>${esc(st.name)}</b>${st.title ? titleTag(st.title) : ''}</div>${close ? `<button class="ghost icon" data-rclose title="Schließen">${icon('x')}</button>` : ''}</div>
    ${tabs ? `<div class="st-tabs"><button class="on" data-sttab="ov">${icon('layout-grid')}Übersicht</button><button data-sttab="tt">${icon('medal')}Titel${nOn ? ` <i>${nOn}</i>` : ''}</button><button data-pvopen="${esc(st.name)}">${icon('trophy')}Pokale</button>${st.shop ? `<button data-sttab="shop">${icon('coins')}Shop <i>${nfmt(st.shop.bal)}</i></button>` : ''}</div>` : ''}
    <div class="st-pane on" data-pane="ov">
    <div class="st-grid">${tile(st.games, 'Spiele')}${tile(st.wins, 'Siege')}${tile(st.rate + ' %', 'Siegquote')}${tile(st.podium, 'Podest')}${tile(st.nights, 'Quiznächte')}${tile(st.nightWins, 'Quiznacht-Siege')}${tile(st.right, 'Richtige Antworten')}${tile(st.season.rank ? `${st.season.rank}.` : '–', `${esc(st.season.name)} · ${st.season.pts} P.`)}</div>
    <div class="st-line">${fav ? `<span>${icon('heart')}Am liebsten: <b>${esc(PROF_MODE_TXT[fav[0]] || fav[0])}</b> (${fav[1]}×)</span>` : ''}${best ? `<span>${icon('trophy')}Am stärksten: <b>${esc(PROF_MODE_TXT[best[0]] || best[0])}</b> (${best[1]} Siege)</span>` : ''}</div>
    ${st.rivals?.rival ? `<div class="st-line"><span>${icon('swords')}Dein Rivale: <b>${esc(st.rivals.rival.name)}</b> – ${st.rivals.rival.w}:${st.rivals.rival.l} in ${st.rivals.rival.games} gemeinsamen Spielen</span></div>` : ''}
    ${yearHtml(st)}
    <button class="pv-open" data-pvopen="${esc(st.name)}">${icon('trophy')}<span><b>Pokal-Vitrine</b><small>Alle Pokale ansehen – mit jedem Erfolg wird der Pokal wertvoller</small></span>${icon('chevron-right')}</button>
    <div class="st-ach"><small>Erfolge · ${on} von ${st.achv.length}</small><div>${st.achv.map((a) => `<span class="ach ${a.on ? 'on' : ''}" title="${esc(a.note || a.title)}">${icon(a.icon)}<b>${esc(a.title)}</b>${a.note ? `<i>${esc(a.note)}</i>` : ''}</span>`).join('')}</div></div>
    </div>
    ${tabs ? `<div class="st-pane" data-pane="tt">
    ${st.myTitles ? `<div class="st-mytt"><small>${icon('medal')} Deine Titel${guest ? ' · ein-/ausschalten, der oberste eingeschaltete steht neben deinem Namen' : ''}</small>${myTitlesHtml(st.myTitles)}</div>` : ''}
    ${st.titles?.length ? `<div class="st-ttl"><small>${icon('list-checks')} Alle Titel – wie man sie bekommt und wer sie hat</small>${titlesHtml(st.titles, st.name, st.prog)}</div>` : ''}
    </div>` : ''}
    ${tabs && st.shop ? `<div class="st-pane" data-pane="shop"><div class="st-shop" data-shopname="${esc(st.name)}">${shopHtml(st.shop)}</div></div>` : ''}
    ${guest && !st.acc ? `<p class="muted st-hint">${icon('lock')}Tipp: Leg beim Beitreten einen Account an (Name + Code) – dann kann niemand unter deinem Namen spielen.</p>` : ''}</div>`;
}
// Ansage auf Anzeige/Stream (und Gamemaster): eine Karte je Spieler – Hauptsache groß mit Pokal (Geheimnis vor Easter Egg vor Erfolg), der Rest als Zeilen darunter
const ACHV_Q = [];
const achvKind = (it) => (it.secret ? 'secret' : it.egg ? 'egg' : it.reward ? 'reward' : 'achv');
function achvStage(d, { sound = false } = {}) {
  if (!d?.items?.length) return;
  const q = ACHV_Q.find((x) => x.name === d.name); // gleicher Spieler noch in der Schlange → zusammenlegen
  if (q) q.items.push(...d.items); else ACHV_Q.push({ name: d.name, av: d.av, items: [...d.items], sound });
  if (!achvStage.busy) achvNext();
}
function achvNext() {
  if (!ACHV_Q.length) { achvStage.busy = false; return; }
  achvStage.busy = true;
  if (document.querySelector('.eggfx:not(.out), .pventry:not(.out), .nightfx')) return setTimeout(achvNext, 500); // erst den laufenden Effekt ausspielen
  const d = ACHV_Q.shift(), rank = { secret: 0, egg: 1, reward: 2, achv: 3 };
  const items = d.items.sort((a, b) => rank[achvKind(a)] - rank[achvKind(b)]), it = items[0], k = achvKind(it), rest = items.slice(1);
  const lbl = { secret: 'Geheimnis entdeckt!', egg: 'Easter Egg gefunden!', reward: 'Belohnung freigeschaltet', achv: 'Erfolg freigeschaltet' };
  const tr = trophySvg({ shape: k === 'egg' ? 'egg' : k === 'secret' ? 'big' : 'cup', tier: k === 'reward' ? 3 : 2, ic: it.icon }, { big: true });
  const el = document.createElement('div'); el.className = 'achfx k-' + k;
  el.innerHTML = `<div class="achfx-in"><div class="achfx-tr">${tr}</div><div class="achfx-tx"><small>${lbl[k]}</small>
    <b>${esc(it.title)}</b><span class="achfx-who">${d.av ? `<span class="avatar face">${avatarSvg(d.av)}</span>` : ''}${esc(d.name)}</span>${it.note ? `<i>${esc(it.note)}</i>` : ''}
    ${rest.length ? `<div class="achfx-more">${rest.slice(0, 4).map((x) => `<span class="k-${achvKind(x)}">${icon(x.icon)}<em>${esc(lbl[achvKind(x)].replace('!', ''))}:</em> ${esc(x.title)}</span>`).join('')}${rest.length > 4 ? `<span>+ ${rest.length - 4} weitere</span>` : ''}</div>` : ''}</div></div>`;
  document.body.appendChild(el);
  if (d.sound) { try { (k === 'secret' || k === 'egg' ? sfx.tusch : sfx.cheer)(); } catch {} }
  const ms = 4300 + Math.min(4, rest.length) * 600;
  setTimeout(() => el.classList.add('out'), ms); setTimeout(() => { el.remove(); achvNext(); }, ms + 600);
}
// Goldener Stern auf der Anzeige: nur zum Zuschauen, wer ihn schnappt
function eggPopView(d) {
  if (d?.kind !== 'star') return;
  document.querySelector('.eggview')?.remove();
  const el = document.createElement('div'); el.className = 'eggview'; el.dataset.id = d.id;
  el.innerHTML = `<span class="eggview-s">${icon('star')}</span><div><small>Easter Egg</small><b>Goldener Stern – wer tippt zuerst?</b></div>`;
  document.body.appendChild(el); el._t = setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 500); }, (d.ms || 6000) + 400);
}
function eggPopViewEnd(d) {
  const el = document.querySelector(`.eggview[data-id="${d?.id}"]`); if (!el) return;
  clearTimeout(el._t); el.classList.add('got'); el.querySelector('b').textContent = `${d.by} hat den Stern!`;
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 500); }, 2600);
}
function achvToast(list) { // neue Erfolge nach dem Spiel – nacheinander einblenden
  list.forEach((a, i) => setTimeout(() => {
    const el = document.createElement('div'); el.className = 'achtoast' + (a.secret ? ' secret' : '') + (a.egg || a.reward ? ' egg' : ''); el.innerHTML = `<span class="r-mk">${icon(a.icon)}</span><div><small>${a.egg ? 'Easter Egg gefunden!' : a.reward ? 'Belohnung freigeschaltet' : a.secret ? 'Geheimnis entdeckt!' : 'Erfolg freigeschaltet'}</small><b>${esc(a.title)}</b>${a.note ? `<i>${esc(a.note)}</i>` : ''}</div>`;
    document.body.appendChild(el); setTimeout(() => el.classList.add('out'), 3800); setTimeout(() => el.remove(), 4400);
  }, i * 4200));
}
function seasonHtml(sv, { compact = false } = {}) {
  if (!sv) return '';
  const rows = (compact ? sv.table.slice(0, 8) : sv.table.slice(0, 15));
  return `<div class="hof season ${compact ? 'compact' : ''}"><div class="hof-head"><span class="r-mk">${icon('flag')}</span><div><small>Saison-Wertung · seit ${new Date(sv.start).toLocaleDateString('de-AT')}${sv.until ? ` · bis ${new Date(sv.until + 'T12:00:00').toLocaleDateString('de-AT')}${sv.daysLeft != null ? (sv.daysLeft ? ` (noch ${sv.daysLeft} Tag${sv.daysLeft === 1 ? '' : 'e'})` : ' (letzter Tag)') : ''}` : ''}</small><b>${esc(sv.name)}</b></div></div>
    ${rows.length ? `<div class="se-list">${rows.map((e) => `<div class="hof-row ${e.rank === 1 ? 'top' : ''}"${profAttr(e.name)}><span class="hof-n">${e.rank}</span>${e.av ? `<span class="avatar sm face">${avatarSvg(e.av)}</span>` : ''}<b>${esc(e.name)}</b><small>${e.games} Spiele · ${e.wins} Siege</small><em>${e.pts}</em></div>`).join('')}</div>` : '<p class="muted">Noch keine Punkte – jedes Spiel bringt Platzierungspunkte (10/8/6 …), ein Quiznacht-Sieg +5.</p>'}</div>`;
}

// ---------- Hall of Fame (alle Abende) ----------
// Ruhmeshalle: Tempel mit Giebel, Säulen und Nischen – je Saison-Sieger eine goldene Statue, in der Mitte der Champion-Gürtel
// Gold-Filter für Statuen: Helligkeit → dunkles bis helles Gold (einmal je Seite eingefügt)
function goldFilterOnce() {
  if (typeof document === 'undefined' || document.getElementById('qpGoldF')) return;
  const d = document.createElement('div'); d.id = 'qpGoldF'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = '<svg width="0" height="0"><filter id="qpGold" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues="0.30 0.62 0.90 1"/><feFuncG type="table" tableValues="0.18 0.42 0.72 0.96"/><feFuncB type="table" tableValues="0.02 0.06 0.20 0.70"/></feComponentTransfer></filter></svg>';
  document.documentElement.appendChild(d);
}
function hallStatue(av, cls = '') {
  goldFilterOnce();
  const id = 'hs' + (++AV_N), svg = av ? avatarSvg(av) : '';
  // massiver Goldkörper: Umriss des Avatars als Maske (auch wenn Teile durchsichtig sind), darüber der Avatar vergoldet
  const im = av?.img && /^\/(img\/av\/[\w.-]+|pimg\/[\w.%-]+\?v=\d+)$/.test(av.img) ? (AV_IMG_DATA[av.img] || av.img) : '';
  const mask = im ? `url("${im}")` : svg ? `url("data:image/svg+xml,${encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}")` : '';
  return `<div class="hstat ${cls}"><div class="hs-head">${mask ? `<i class="hs-sil" style='-webkit-mask-image:${mask};mask-image:${mask}'></i>` : ''}${svg}</div><svg class="hs-bust" viewBox="0 0 100 52" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset=".35" stop-color="#f3c447"/><stop offset=".7" stop-color="#b8821c"/><stop offset="1" stop-color="#6e4a0c"/></linearGradient></defs><path d="M2 52C2 37 12 29 28 26l13-3h18l13 3c16 3 26 11 26 26z" fill="url(#${id})"/><path d="M38 24l12 14 12-14" stroke="#7a5310" stroke-width="1.6" fill="none" opacity=".6"/><path d="M24 32c-4 6-5 13-5 20M76 32c4 6 5 13 5 20" stroke="#7a5310" stroke-width="1.3" fill="none" opacity=".45"/><path d="M8 44c3-8 10-13 22-16" stroke="#fff6c8" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/></svg></div>`;
}
function hallHtml(h, { big = false } = {}) {
  const items = [];
  if (h.champ) items.push({ belt: true, c: h.champ });
  for (const x of [...(h.statues || [])].reverse()) items.push({ st: x });
  let n = Math.max(5, items.length); if (n % 2 === 0) n++;
  const c = Math.floor(n / 2), order = [c]; for (let k = 1; order.length < n; k++) { order.push(c - k); if (order.length < n) order.push(c + k); }
  const bays = Array(n).fill(null); items.forEach((it, i) => { bays[order[i]] = it; });
  const bay = (it) => {
    if (!it) return `<div class="hl-bay free"><div class="hl-niche"></div><div class="hl-plinth"><div class="hl-plate"><small>Platz frei</small></div></div></div>`;
    if (it.belt) return `<div class="hl-bay belt"><div class="hl-niche"></div><div class="hl-belt">${beltSvg('hb-svg')}<i class="hl-cush"></i></div><div class="hl-plinth"><div class="hl-plate"><b>${profNames(it.c.names)}</b><small>Champion-Gürtel · seit ${it.c.days} Tag${it.c.days === 1 ? '' : 'en'}${it.c.defs > 1 ? ` · ${it.c.defs}× verteidigt` : ''}</small></div></div></div>`;
    const x = it.st;
    return `<div class="hl-bay" data-prof="${esc(x.name)}"><div class="hl-niche"></div>${hallStatue(x.av)}<div class="hl-plinth"><div class="hl-plate"><b>${esc(x.name)}</b><small>${esc(x.season)}</small>${x.pts ? `<small class="hl-pts">${nfmt(x.pts)} Punkte</small>` : ''}</div></div></div>`;
  };
  const cols = '<div class="hl-col"><i></i><i></i><i></i></div>';
  return `<div class="hall ${big ? 'big' : ''}"><div class="hl-ped"><span>Ruhmeshalle</span></div><div class="hl-arch"></div><div class="hl-row">${cols}${bays.map((b) => bay(b) + cols).join('')}</div><div class="hl-floor"></div>${!items.length ? '<p class="hl-empty">Wer eine Saison gewinnt, bekommt hier seine goldene Statue.</p>' : ''}</div>`;
}
// Siegerehrung beim Saisonfinale (Anzeige): Platz 1 steigt als Statue auf den Sockel, Platz 2 + 3 daneben
function ceremonyHtml(c) {
  const [w, b, t] = c.top || [];
  const side = (r, cls) => r ? `<div class="cer-side ${cls}"><div class="cer-av">${avatarSvg(r.av)}</div><div class="cer-ped"><span>${r.rank}</span><b>${esc(r.name)}</b><small>${nfmt(r.pts)} Punkte</small></div></div>` : '<div class="cer-side"></div>';
  return `<div class="cerem"><div class="cer-rays"></div><div class="cer-spot"></div>
    <div class="cer-head"><small>Saisonfinale · Siegerehrung</small><h1>${esc(c.season)}</h1></div>
    <div class="cer-stage">${side(b, 'p2')}<div class="cer-win">${hallStatue(w?.av, 'rise')}<div class="cer-ped gold"><span>1</span><b>${esc(w?.name || '')}</b><small>${nfmt(w?.pts || 0)} Punkte${w?.wins ? ` · ${w.wins} Sieg${w.wins === 1 ? '' : 'e'}` : ''}</small></div></div>${side(t, 'p3')}</div>
    <div class="cer-text">${esc(w?.name || '')} zieht in die Ruhmeshalle ein</div>
    <div class="ep-conf pvc3">${Array.from({ length: 48 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${2.4 + ((i * 7) % 30) / 10}s;--r:${(i * 53) % 360}deg"></i>`).join('')}</div></div>`;
}
// Name in Hall of Fame/Saison/Pokalen: beim Gamemaster ein Klick aufs Profil (host.html [data-prof]); --nl = längstes Wort, damit es nicht mitten im Wort umbricht
const profAttr = (name) => ` data-prof="${esc(name)}" style="--nl:${Math.max(1, ...String(name).split(/[\s-]+/).map((w) => w.length))}"`;
const profNames = (list, sep = ' & ') => list.map((n) => `<span data-prof="${esc(n)}">${esc(n)}</span>`).join(sep);
function hofHtml(h, { compact = false, home = false } = {}) {
  if (!h?.cats?.length) return `<div class="hof empty ${home ? 'compact home' : ''}"><div class="hof-head"><span class="r-mk">${icon('crown')}</span><div><small>Ewige Bestenliste</small><b>Hall of Fame</b></div></div><p class="muted">Noch leer – nach dem ersten Spiel geht's los.</p></div>`;
  const cats = compact ? h.cats.slice(0, 4) : h.cats;
  return `<div class="hof ${compact || home ? 'compact' : ''} ${home ? 'home' : ''}"><div class="hof-head"><span class="r-mk">${icon('crown')}</span><div><small>Ewige Bestenliste · ${h.players} Spieler</small><b>Hall of Fame</b></div></div>
    ${compact ? '' : hallHtml(h)}
    ${h.trophies?.length ? `<div class="hof-t">${icon('trophy')}Pokal-Vitrine</div>${trophyShelfHtml(h.trophies, { compact: true })}` : ''}
    <div class="hof-grid">${cats.map((c) => `<div class="hof-cat"><div class="hof-t">${icon(c.icon)}${esc(c.title)}</div>
      ${c.list.map((x, i) => `<div class="hof-row ${i === 0 ? 'top' : ''}"${profAttr(x.name)}><span class="hof-n">${i + 1}</span>${x.av ? `<span class="avatar sm face">${avatarSvg(x.av)}</span>` : ''}<b>${esc(x.name)}</b><em>${x.v}${c.unit || ''}</em></div>`).join('')}</div>`).join('')}</div></div>`;
}

// ---------- Rückblick am Ende der Quiznacht (Folien) ----------
function recapHtml(r) {
  const sl = r.slide, A = (av) => (av ? `<span class="avatar lg face">${avatarSvg(av)}</span>` : '');
  let body = '';
  if (sl.kind === 'nums') body = `<div class="rc-nums">${sl.nums.map((x, i) => `<div style="--i:${i}"><b>${x.v}</b><span>${esc(x.l)}</span></div>`).join('')}</div>`;
  if (sl.kind === 'games') body = `<div class="rc-games">${sl.games.map((x, i) => `<div style="--i:${i}"><span class="rc-i">${x.i}</span><span class="rc-k">${esc(x.kind)}<small>${esc(x.title)}</small></span><b>${icon('trophy')}${esc(x.win.join(', ') || '–')}</b></div>`).join('')}</div>`;
  if (sl.kind === 'close') body = `<div class="rc-big"><small>${esc(sl.game)}</small><div><b>${esc(sl.w)}</b> vor <b>${esc(sl.l)}</b></div><em>nur ${sl.diff} ${sl.diff === 1 ? 'Punkt' : 'Punkte'} Unterschied</em></div>`;
  if (sl.kind === 'dumm') body = `<div class="rc-list">${sl.items.map((x, i) => `<div style="--i:${i}"><small>${esc(x.name)} auf „${esc(x.q)}“</small><b>„${esc(x.said)}“</b><span>${icon('check')}richtig: ${esc(x.a)}</span></div>`).join('')}</div>`;
  if (sl.kind === 'bluff') body = `<div class="rc-list">${sl.items.map((x, i) => `<div style="--i:${i}"><small>„${esc(x.q)}“</small><b>„${esc(x.text)}“</b><span>von ${esc(x.by.join(', '))} · ${x.fooled} reingefallen</span></div>`).join('')}</div>`;
  if (sl.kind === 'marks') body = `<div class="rc-list">${sl.items.map((x, i) => `<div style="--i:${i}"><small>${esc(x.game)}</small><b>${esc(x.text)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ''}</div>`).join('')}</div>`;
  if (sl.kind === 'mvp') body = `<div class="rc-list">${sl.items.map((x, i) => `<div style="--i:${i}"><small>${icon(x.ic)} ${esc(x.t)}</small><b>${esc(x.names.join(', ') || '–')}</b></div>`).join('')}</div>`;
  if (sl.kind === 'half') body = `<div class="rc-games">${sl.top.map((x, i) => `<div style="--i:${i}"><span class="rc-i">${x.rank}</span><span class="rc-k">${A(x.av)}${esc(x.name)}</span><b>${x.pts} Pkt</b></div>`).join('')}</div><div class="rc-big"><em>${sl.left ? `Noch ${sl.left} Spiel${sl.left === 1 ? '' : 'e'} – ` : ''}${sl.gap <= 15 ? 'alles noch drin!' : `${sl.gap} Punkte zwischen Erstem und Letztem`}</em></div>`;
  if (sl.kind === 'climb') body = `<div class="rc-big">${A(sl.av)}<div><b>${esc(sl.name)}</b></div><em>von Platz ${sl.from} auf Platz ${sl.to}</em></div>`;
  if (sl.kind === 'end') body = `<div class="rc-big"><div class="rc-win">${sl.win.map((w) => `<span>${A(w.av)}<b>${esc(w.name)}</b></span>`).join('')}</div><em>${sl.win.length > 1 ? 'teilen sich den Sieg' : 'gewinnt die Quiznacht'} mit ${sl.pts} Punkten</em></div>`;
  return `<div class="recap ${r.el > 2500 ? 'still' : ''}" style="--ms:${r.ms}ms;--el:${Math.max(0, r.el || 0)}ms"><div class="rc-head"><span class="r-mk">${icon('star')}</span><div><small>${r.half ? 'Halbzeit-Show' : 'Rückblick'} · ${r.i + 1}/${r.n}</small><b>${esc(sl.title)}</b></div></div>${body}<div class="rc-bar"><i></i></div></div>`;
}

// ---------- Mehr Infos auf der Anzeige ----------
// Quiznacht-Lobby: Verlauf, als Nächstes, Award-Zwischenstand
function nightPanels(s) {
  const n = s.night, parts = [];
  if (n.games.length) parts.push(`<div class="npanel"><small>Bisher gespielt</small>${n.games.slice(-6).map((x, i) => {
    const win = x.rows.filter((r) => r.place === 1).map((r) => n.standings.find((y) => y.pid === r.pid)?.name).filter(Boolean);
    return `<div class="npl"><b>${n.games.length - Math.min(6, n.games.length) + i + 1}</b><span>${esc(x.kind)}</span><em>${esc(win.join(', ') || '–')}</em></div>`;
  }).join('')}</div>`);
  const next = n.plan?.[0] ? `${n.plan[0].kind} · ${n.plan[0].title}` : n.wish ? `${NIGHT_TYPES[n.wish.type]?.[0] || ''} (Wunsch von ${n.wish.name})` : n.picker?.length ? `${n.picker.map((id) => n.standings.find((x) => x.pid === id)?.name).filter(Boolean).join(', ')} ${n.picker.length > 1 ? 'dürfen' : 'darf'} wählen` : 'wählt der Gamemaster';
  parts.push(`<div class="npanel"><small>Als Nächstes</small><div class="nnextv">${icon('arrow-right')}${esc(next)}</div>${n.doubleNext ? '<div class="nnextv dbl">Doppelte Punkte!</div>' : ''}${nightEvHtml(n)}</div>`);
  if (n.vote) parts.unshift(`<div class="npanel">${nightVoteHtml(n)}</div>`);
  if (n.allin && !n.allin.done) parts.unshift(`<div class="npanel">${allinHtml(n, 'board')}</div>`);
  if (n.dare) parts.push(`<div class="npanel">${dareHtml(n)}</div>`);
  if (n.wheel) parts.push(`<div class="npanel">${wheelResHtml(n)}</div>`);
  if (chalsHtml(n)) parts.push(`<div class="npanel">${chalsHtml(n)}</div>`);
  if (n.rivals?.length) parts.push(`<div class="npanel">${rivalsHtml(n)}</div>`);
  if (n.bets?.length) parts.push(`<div class="npanel">${nightBetsHtml(n)}</div>`);
  if (n.events?.length) parts.push(`<div class="npanel"><small>Ereignisse</small>${n.events.slice(-4).reverse().map((e) => `<div class="npl"><i>${icon(e.ic)}</i><span>${esc(e.t)}</span><em>nach Spiel ${e.game}</em></div>`).join('')}</div>`);
  if (n.live?.length) parts.push(`<div class="npanel"><small>Awards bisher</small>${n.live.slice(0, 5).map((a) => `<div class="npl"><i>${icon(a.icon)}</i><span>${esc(a.title)}</span><em>${esc(a.names.join(', '))}</em></div>`).join('')}</div>`);
  return `<div class="npanels">${parts.join('')}</div>`;
}
// Fortschritt im laufenden Spiel
function gameProgress(s) {
  const m = s.settings?.mode;
  if (s.state === 'lobby' || s.state === 'end') return '';
  if (['classic', 'buzzer', 'all'].includes(m) && s.board) {
    const all = s.board.flatMap((c) => c.cells), left = all.filter((c) => !c.used).length;
    return `noch ${left} von ${all.length} Feldern`;
  }
  if (m === 'duemmste' && s.d) return `Runde ${s.d.round || 1} · noch ${s.d.alive?.length ?? '?'} im Spiel`;
  if (m === 'werbinich' && s.w) return `${s.w.guessed.length} von ${s.w.order.length} erraten`;
  const x = s.i ? [s.i.idx, s.i.n, 'Fangfrage'] : s.s ? [s.s.idx, s.s.total, 'Song'] : s.r ? [s.r.idx, s.r.total, 'Runde'] : s.m ? [s.m.idx, s.m.total, 'Frage'] : s.l ? [s.l.idx, s.l.total, 'Frage'] : s.t ? [s.t.round, s.t.rounds, 'Liste'] : null;
  return x ? `${x[2]} ${x[0] + 1} von ${x[1]} · noch ${x[1] - x[0] - 1}` : '';
}
// Laufband unten auf der Anzeige (wie im Fernsehen): Fortschritt (falls nicht schon im Kopf) · Zuletzt · Führung · Zuschauer · Quiznacht-Stand · PIN
function boardInfo(s) {
  let occ = s?.theme?.label ? `<span class="tk tk-occ"><em>${icon(s.theme.preset === 'finale' ? 'trophy' : s.theme.preset === 'geburtstag' ? 'gift' : 'party-popper')}${s.theme.preset === 'finale' ? 'Heute' : 'Anlass'}</em>${esc(s.theme.label)}</span>` : '';
  const dm = (iso) => { const [y, m, d] = iso.split('-'); return `${+d}.${+m}.`; };
  const se = s?.seasonEnd ? `<span class="tk tk-occ"><em>${icon('flag')}Saison</em>${esc(s.seasonEnd.name)} läuft bis ${dm(s.seasonEnd.until)}${s.seasonEnd.days ? ` – noch ${s.seasonEnd.days} Tag${s.seasonEnd.days === 1 ? '' : 'e'}` : ' – letzter Tag!'}</span>` : '';
  occ += se;
  if (!s || ['lobby', 'end'].includes(s.state) || isNight(s)) return occ;
  const p = progOf(s) ? '' : gameProgress(s), n = s.night;
  const top = n ? (n.teams || n.standings).slice(0, 6) : []; // was nicht passt, blendet die Anzeige aus (fitTicker)
  const ranked = (s.teams || []).filter((t) => typeof t.score === 'number').slice().sort((a, b) => b.score - a.score);
  const lead = !n && ranked.length > 1 && ranked[0].score > 0 ? (ranked[0].score > ranked[1].score ? `${esc(ranked[0].name)} mit ${ranked[0].score - ranked[1].score} Punkt${ranked[0].score - ranked[1].score === 1 ? '' : 'en'} Vorsprung` : 'Gleichstand an der Spitze') : '';
  const it = (k, v, cls = '') => `<span class="tk ${cls}"><em>${k}</em>${v}</span>`;
  return `${occ}${p ? it('Stand', esc(p)) : ''}${s.lastRes ? it('Zuletzt', esc(s.lastRes), 'last') : ''}${lead ? it('Führung', lead) : ''}
    ${s.watch ? it('Zuschauer', `${s.watch.n}${s.watch.key && s.watch.tipped ? ` · ${s.watch.tipped} getippt` : ''}`) : ''}
    ${n ? `<span class="tk tk-night"><em>${esc(n.title)}</em>${top.map((x, i) => `<i class="tkn" style="--c:${x.color}"><b>${x.rank ?? i + 1}.</b>${esc(x.name)} <u>${x.pts}</u></i>`).join('')}</span>` : ''}
    ${s.champ ? it('Champion', `${icon('crown')}${esc(s.champ.names.join(' & '))} · seit ${s.champ.days} Tag${s.champ.days === 1 ? '' : 'en'}${s.champ.defs > 1 ? ` · ${s.champ.defs}× verteidigt` : ''}`, 'champ') : ''}
    ${s.gm ? `<span class="tk tk-gm"><span class="avatar face sm gmav">${avatarSvg(s.gm.av)}</span><em>${icon(s.gm.look)}Gamemaster</em>${esc(s.gm.name)}</span>` : ''}
    <span class="tk-pin">Mitspielen: PIN <b>${esc(s.pin || '')}</b></span>`;
}

// ---------- Song erraten ----------
const isS = (s) => s.settings?.mode === 'song';
const S_LABEL = ['0,1 s', '0,5 s', '1 s', '3 s', '5 s'];
function renderSTop(s) {
  const x = s.s; if (!x) return '';
  const open = s.state === 'splay';
  return frameTop(s, 'music', 'Song ', 'erraten', { chip: ftChip(open ? 'Jetzt einloggen' : 'Punkte', open ? `${x.pts} Punkt${x.pts === 1 ? '' : 'e'}` : '5 → 1') });
}
// Zeitleiste mit den 5 Stufen
function sTimeline(x, done) {
  return `<div class="s-line">${S_LABEL.map((t, i) => `<div class="s-st ${done || i < x.stage - 1 ? 'past' : ''} ${!done && i === x.stage - 1 ? 'now' : ''}"><b>${t}</b><small>${5 - i} Pkt</small></div>`).join('')}</div>`;
}
const sEq = () => `<div class="s-eq">${Array.from({ length: 24 }, (_, i) => `<i style="--d:${((i * 37) % 11) / 10}s;--h:${20 + ((i * 53) % 80)}%"></i>`).join('')}</div>`;
function renderSStage(s, { role = 'board', peek = true } = {}) {
  const x = s.s; if (!x) return '';
  const show = s.state === 'sshow' || s.state === 'end', n = s.teams.length;
  const ans = x.answer;
  let center;
  if (show && ans) center = `<div class="s-sol">${ans.cover ? `<img src="${esc(ans.cover)}" alt="" draggable="false">` : `<span class="s-nocover">${icon('music')}</span>`}<div><small>Lösung</small><b>${esc(ans.title)}</b><span>${esc(ans.artist)}</span></div></div>`;
  else if (s.state === 'sready') center = `<div class="m-q wait"><small>Song ${x.idx + 1}</small><b>${x.ready === 'err' ? 'Hörprobe lädt nicht' : x.ready ? 'Gleich geht\'s los' : 'Wird vorbereitet …'}</b><span class="m-pts">${x.ready === 'err' ? 'Diesen Song bitte überspringen' : 'Stufe 1 = 5 Punkte · falsch kostet genauso viel'}</span></div>`;
  else center = `<div class="s-play2"><div class="s-disc"></div><div class="s-right">${sEq()}<div class="s-now">Stufe ${x.stage}: <b>${S_LABEL[x.stage - 1] || ''}</b></div></div></div>`;
  const status = show ? '' : s.state === 'splay' ? `<div class="m-status ${x.locks.length >= n && n ? 'all' : ''}">${icon('lock')}<b>${x.locks.length}</b> von <b>${n}</b> eingeloggt</div>` : '';
  const hostSol = role === 'host' && !show && ans ? hostAnswer(`${ans.title} – ${ans.artist}`, peek, 'Lösung') : '';
  // Wer hat was getippt: Gamemaster immer, alle anderen nach der Auflösung
  const hide = role === 'host' && !peek && !show; // Lösung versteckt (Bildschirm geteilt) → auch Antworten verbergen
  const list = (role === 'host' || show) && x.locks.length ? `<div class="s-locks">${x.locks.map((l0) => {
    const l = hide ? { ...l0, text: '••••', ok: null } : l0;
    const d = x.delta?.[l.pid];
    return `<div class="s-lk ${l.ok === true ? 'ok' : l.ok === false ? 'bad' : ''}"><b>${esc(l.name)}</b><span>${esc(l.text || '')}</span><em>Stufe ${l.stage}${d != null ? ` · ${d > 0 ? '+' : ''}${d}` : role === 'host' && l.ok != null ? ` · ${l.ok ? '+' : '−'}${6 - l.stage}` : ''}</em>${role === 'host' && show ? `<button class="ghost icon sm" data-sjudge="${l.pid}" data-ok="${l.ok ? 0 : 1}" title="${l.ok ? 'Doch falsch' : 'Doch richtig'}">${icon(l.ok ? 'x' : 'check')}</button>` : ''}</div>`;
  }).join('')}</div>` : '';
  return `<div class="s-stage">${sTimeline(x, show)}${center}<div class="m-under">${status}${hostSol}</div>${list}</div>`;
}
// Spielerkarten: Schloss = eingeloggt (mit Stufe), nach der Auflösung +/- Punkte
function sCardExtra(s) {
  return (t) => {
    const x = s.s; if (!x) return '';
    const l = x.locks.find((y) => s.teams.find((tt) => tt.id === t.id)?.members?.some((m) => m.id === y.pid));
    if (!l) return '';
    const d = x.delta?.[l.pid];
    return `<div class="m-mark in">${icon('lock')}</div><div class="s-cst">Stufe ${l.stage}</div>${d != null ? `<div class="m-delta ${d > 0 ? 'plus' : 'minus'}">${d > 0 ? '+' : ''}${d}</div>` : ''}`;
  };
}
// Abspielen (Anzeige oder Gamemaster-PC – je nach Einstellung)
let sAudio = null, sAudioIdx = null;
// Nächster Song / Endstand / anderes Spiel → laufenden Ausschnitt sofort stoppen
function songStopIfStale(s) {
  if (!sAudio || sAudio.paused) return;
  if (!s || !isS(s) || s.state === 'end' || s.state === 'sready' || s.s?.idx !== sAudioIdx) { try { sAudio.pause(); } catch {} document.body.classList.remove('s-playing'); }
}
function songPlay(msg) {
  try { sAudio?.pause(); } catch {}
  sAudioIdx = msg.idx;
  sAudio = new Audio(msg.url);
  sAudio.onplay = () => document.body.classList.add('s-playing');
  sAudio.onended = sAudio.onpause = () => document.body.classList.remove('s-playing');
  return sAudio.play().catch((e) => { document.body.classList.remove('s-playing'); throw e; });
}

// ---------- Spielbrett: wer wählt gerade das nächste Feld ----------
function turnBanner(s, role = 'board') {
  if (s.state !== 'board' || !s.turn) return '';
  const t = teamById(s, s.turn); if (!t) return '';
  const mine = role === 'player' && s.me?.teamId === t.id;
  const who = mine ? (s.settings.solo || t.members?.length === 1 ? 'Du wählst' : 'Ihr wählt') : `${esc(t.name)} wählt`;
  return `<div class="turnban ${mine ? 'mine' : ''}" style="--c:${t.color}">${avatar(t)}<b>${who}</b><span>das nächste Feld</span></div>`;
}

// Flüssige Balken (4 Hints: Zeit bis zum nächsten Hinweis) – jedes Bild neu, nicht nur alle 100 ms
(function rBars() {
  if (rClock?.kind === 'hints') {
    const left = 10000 - (rNow() % 10000), p = rClock.running ? 1 - left / 10000 : null;
    document.querySelectorAll('[data-rnext]').forEach((el) => { if (p != null) el.style.width = `calc((100% - 48px) * ${p.toFixed(4)})`; });
  }
  requestAnimationFrame(rBars);
})();

// ---------- Ergebnisbild (Endstand / Quiznacht-Sieger) – SVG 1600×900, im Browser zu PNG (resultPng) ----------
const RES_MODE = { classic: 'board', buzzer: 'board', all: 'board', duemmste: 'dumm', werbinich: 'wer', hints: 'hints', speed: 'speed', puzzle: 'puzzle', blitz: 'blitz', idiot: 'idiot', turnier: 'turnier', wwm: 'wwm', wlam: 'wlam', top100: 'top', song: 'song', mehr: 'mehr', slf: 'slf' };
function resultEntries(s) {
  let list;
  if (s.night && s.state === 'nfinal') {
    list = (s.night.teams ? s.night.teams.map((t) => ({ name: t.name, pts: t.pts, color: t.color, avs: t.members.map((m) => m.av), pvls: t.members.map((m) => m.pvl), sub: t.members.map((m) => m.name).join(', ') }))
      : s.night.standings.map((x) => ({ name: x.name, pts: x.pts, color: x.color, avs: [x.av], pvl: x.pvl })));
  } else {
    list = (s.teams || []).map((t) => ({ name: t.name, pvl: t.pvl, pts: t.score, color: t.color, avs: t.av ? [t.av] : (t.members || []).map((m) => m.av), pvls: t.av ? null : (t.members || []).map((m) => m.pvl), sub: s.settings?.solo ? '' : (t.members || []).map((m) => m.name).join(', ') }));
  }
  list.sort((a, b) => b.pts - a.pts);
  list.forEach((x, i) => (x.rank = i && x.pts === list[i - 1].pts ? list[i - 1].rank : i + 1));
  return list;
}
function resultSvg(s, fonts = {}) {
  const W = 1600, H = 900, night = !!(s.night && s.state === 'nfinal'), E = resultEntries(s);
  const X = (t) => esc(String(t ?? ''));
  const fit = (t, size, max, extra = '') => { const w = String(t).length * size * 0.5; return `${extra}${w > max ? ` textLength="${max}" lengthAdjust="spacingAndGlyphs"` : ''}`; };
  const cut = (t, n) => { t = String(t ?? ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const av = (a, x, y, d, color, name) => (a ? avatarSvg(a).replace('<svg ', `<svg x="${x}" y="${y}" width="${d}" height="${d}" `)
    : `<circle cx="${x + d / 2}" cy="${y + d / 2}" r="${d / 2}" fill="${color}"/><text x="${x + d / 2}" y="${y + d * 0.64}" font-size="${d * 0.4}" text-anchor="middle" font-family="QD" fill="#fff">${X(initials(name))}</text>`);
  const ring = (cx, cy, r, color, win) => `<circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="#0e0c2a"/><circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="none" stroke="${win ? '#ffd23f' : color}" stroke-width="5"/>${win ? `<circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="url(#glow)"/>` : ''}`;
  const faces = (x, cx, cy, d) => { const avs = x.avs.filter(Boolean).slice(0, 3); if (avs.length <= 1) return av(avs[0], cx - d / 2, cy - d / 2, d, x.color, x.name); const dd = d * 0.62, step = dd * 0.72, x0 = cx - ((avs.length - 1) * step) / 2; return avs.map((a, i) => av(a, x0 + i * step - dd / 2, cy - dd / 2, dd, x.color, x.name)).join(''); };
  const date = new Date().toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const kind = night ? 'Quiznacht · Gesamtsieger' : `${(NIGHT_TYPES[RES_MODE[s.settings?.mode]] || ['Quiz'])[0]} · Endstand`;
  const title = night ? s.night.title : s.title;
  // Podest
  const pod = [E.find((x) => x.rank === 2) || E[1], E[0], E.find((x) => x.rank === 3 && x !== E[1]) || E[2]];
  const PW = 270, PG = 22, px0 = 70 + (860 - (3 * PW + 2 * PG)) / 2, base = 842;
  const podium = pod.map((x, i) => {
    if (!x) return '';
    const h = [235, 175, 130][Math.min(3, x.rank) - 1], x0 = px0 + i * (PW + PG), top = base - h, win = x.rank === 1, d = win ? 170 : 132, cy = top - d / 2 - 24, cx = x0 + PW / 2;
    return `<g><polygon points="${x0 + 16},${top} ${x0 + PW},${top} ${x0 + PW - 16},${base} ${x0},${base}" fill="url(#pod${win ? 'w' : ''})"/>
      <polygon points="${x0 + 16},${top} ${x0 + PW},${top} ${x0 + PW - 1.4},${top + 8} ${x0 + 14.6},${top + 8}" fill="${x.color}"/>
      <text x="${cx}" y="${base - 18}" font-family="QD" font-size="${win ? 120 : 96}" text-anchor="middle" fill="#ffffff" opacity=".08">${x.rank}</text>
      <text x="${cx}" y="${top + 56}" font-family="QD" font-size="36" text-anchor="middle" fill="#fff"${fit(cut(x.name, 22), 36, PW - 40)}>${X(cut(x.name, 22))}</text>
      <text x="${cx}" y="${top + 98}" font-family="QD" font-size="34" text-anchor="middle" fill="${win ? '#ffd23f' : '#bcb8ec'}">${x.pts} Pkt</text>
      ${x.sub && h > 150 ? `<text x="${cx}" y="${top + 132}" font-family="QL" font-size="17" text-anchor="middle" fill="#8b86c8"${fit(cut(x.sub, 40), 17, PW - 40)}>${X(cut(x.sub, 40))}</text>` : ''}
      ${ring(cx, cy, d / 2, x.color, win)}${faces(x, cx, cy, d)}
      ${win ? `<path transform="translate(${cx - 30} ${cy - d / 2 - 62}) scale(2.5)" d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" fill="#ffd23f" stroke="#1b1500" stroke-width=".8"/>` : ''}</g>`;
  }).join('');
  // rechte Spalte: weitere Plätze + Awards
  const used = new Set(pod.filter(Boolean)); const rest = E.filter((x) => !used.has(x));
  const awards = night ? (s.night.awards || []).slice(0, 3) : [];
  const RX = 1000, RW = 530; let y = 300, side = '';
  const rows = rest.slice(0, awards.length ? 4 : 8);
  if (rows.length) side += `<text x="${RX}" y="${y}" font-family="QL" font-size="18" letter-spacing="3" fill="#8b86c8">WEITERE PLÄTZE</text>`, y += 18;
  rows.forEach((x) => { side += `<g><polygon points="${RX + 10},${y} ${RX + RW},${y} ${RX + RW - 10},${y + 54} ${RX},${y + 54}" fill="#1e1b52" opacity=".92"/><rect x="${RX + 2}" y="${y}" width="5" height="54" fill="${x.color}"/>
    <text x="${RX + 42}" y="${y + 38}" font-family="QD" font-size="30" text-anchor="middle" fill="#8b86c8">${x.rank}</text>${av(x.avs.find(Boolean), RX + 72, y + 6, 42, x.color, x.name)}
    <text x="${RX + 128}" y="${y + 37}" font-family="QD" font-size="28" fill="#fff"${fit(cut(x.name, 24), 28, 270)}>${X(cut(x.name, 24))}</text><text x="${RX + RW - 26}" y="${y + 37}" font-family="QD" font-size="28" text-anchor="end" fill="#bcb8ec">${x.pts}</text></g>`; y += 62; });
  if (rest.length > rows.length) { side += `<text x="${RX + 10}" y="${y + 18}" font-family="QL" font-size="17" fill="#8b86c8">+ ${rest.length - rows.length} weitere</text>`; y += 34; }
  if (awards.length) {
    y += rows.length ? 22 : 0;
    side += `<text x="${RX}" y="${y}" font-family="QL" font-size="18" letter-spacing="3" fill="#8b86c8">AWARDS DES ABENDS</text>`; y += 18;
    awards.forEach((a) => { side += `<g><polygon points="${RX + 10},${y} ${RX + RW},${y} ${RX + RW - 10},${y + 70} ${RX},${y + 70}" fill="#27236a"/><rect x="${RX + 2}" y="${y}" width="5" height="70" fill="#ffd23f"/>
      <text x="${RX + 30}" y="${y + 28}" font-family="QL" font-size="16" letter-spacing="2" fill="#ffd23f"${fit(cut(a.title, 40).toUpperCase(), 16 * 1.2, RW - 60)}>${X(cut(a.title, 40).toUpperCase())}</text>
      <text x="${RX + 30}" y="${y + 58}" font-family="QD" font-size="28" fill="#fff"${fit(cut(a.names.join(', '), 34), 28, RW - 60)}>${X(cut(a.names.join(', '), 34))}</text></g>`; y += 80; });
  }
  if (!rows.length && !awards.length) side = `<text x="${RX + RW / 2}" y="560" font-family="QD" font-size="44" text-anchor="middle" fill="#3a358f">GG!</text>`;
  const font = (n, d) => (d ? `@font-face{font-family:'${n}';src:url(data:font/woff2;base64,${d}) format('woff2')}` : '');
  const grid = Array.from({ length: 33 }, (_, i) => `<path d="M${i * 50} 0V${H}" />`).join('') + Array.from({ length: 19 }, (_, i) => `<path d="M0 ${i * 50}H${W}" />`).join('');
  const info = night ? `${s.night.games.length} Spiel${s.night.games.length === 1 ? '' : 'e'} · ${E.length} ${s.night.teams ? 'Teams' : 'Spieler'}` : `${E.length} ${s.settings?.solo ? 'Spieler' : 'Teams'}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><style>${font('QD', fonts.display)}${font('QL', fonts.label)}</style>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b52"/><stop offset=".55" stop-color="#13112e"/><stop offset="1" stop-color="#0b0a1f"/></linearGradient>
<radialGradient id="l1" cx=".22" cy=".7" r=".55"><stop offset="0" stop-color="#3346f0" stop-opacity=".45"/><stop offset="1" stop-color="#3346f0" stop-opacity="0"/></radialGradient>
<radialGradient id="l2" cx=".85" cy=".05" r=".5"><stop offset="0" stop-color="#ffd23f" stop-opacity=".16"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop offset=".6" stop-color="#ffd23f" stop-opacity=".45"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
<linearGradient id="pod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#312c80"/><stop offset="1" stop-color="#1e1b52"/></linearGradient>
<linearGradient id="podw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4658ff"/><stop offset="1" stop-color="#1f2aa6"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#l1)"/><rect width="${W}" height="${H}" fill="url(#l2)"/>
<g stroke="#ffffff" stroke-opacity=".035" stroke-width="1">${grid}</g>
<g transform="translate(70 52) scale(2.2)"><path d="M6 0h10l-6 22H0z" fill="#ffd23f"/><path d="M19 0h11l-6 22H13z" fill="#3346f0"/></g>
<text x="150" y="94" font-family="QD" font-size="40" fill="#fff">QUIZ<tspan fill="#ffd23f">/</tspan>PARTY</text>
<text x="${W - 70}" y="92" font-family="QL" font-size="20" letter-spacing="3" text-anchor="end" fill="#8b86c8">${X(date)}</text>
<text x="70" y="170" font-family="QL" font-size="22" letter-spacing="4" fill="#ffd23f">${X(kind.toUpperCase())}</text>
<text x="70" y="240" font-family="QD" font-size="68" fill="#fff"${fit(cut(title, 48).toUpperCase(), 68 * 1.05, W - 140)}>${X(cut(title, 48).toUpperCase())}</text>
${podium}${side}
<text x="${W - 70}" y="${H - 24}" font-family="QL" font-size="16" letter-spacing="2" text-anchor="end" fill="#59608a">${X(info.toUpperCase())}</text>
</svg>`;
}
let RES_FONTS = null;
async function resFonts() {
  if (!RES_FONTS) {
    const b64 = async (u) => { try { const r = await fetch(u); const bytes = new Uint8Array(await r.arrayBuffer()); let str = ''; for (let i = 0; i < bytes.length; i += 0x8000) str += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(str); } catch { return ''; } };
    RES_FONTS = { display: await b64('/fonts/game-display-900.woff2'), label: await b64('/fonts/game-label-700.woff2') };
  }
  return RES_FONTS;
}
async function resultPng(s) {
  await resFonts(); await avImgPreload(s);
  const svg = resultSvg(s, RES_FONTS);
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('Bild ließ sich nicht zeichnen')); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const c = document.createElement('canvas'); c.width = 1600; c.height = 900;
  c.getContext('2d').drawImage(img, 0, 0);
  return c.toDataURL('image/png');
}

// ---------- Endstand im neuen Design: Podest mit runden Avataren + Leuchtrand, weitere Plätze darunter ----------
function endPodium(E, { rest = true } = {}) {
  const face = (x) => { const avs = (x.avs || []).map((a, i) => ({ av: a, name: x.name, color: x.color, pvl: x.pvls ? x.pvls[i] : x.pvl })).filter((a) => a.av).slice(0, 3); return avs.length ? avs.map((a) => avatar(a)).join('') : `<span class="avatar face ini">${esc(initials(x.name))}</span>`; };
  const pod = [E[1], E[0], E[2]];
  const tie = E.length > 1 && E.every((x) => x.pts === E[0].pts); // alle gleich → niemand gewinnt, keine Krone
  const H = { 1: 'h1', 2: 'h2', 3: 'h3' };
  const top = `<div class="epod">${pod.map((x, i) => (x ? `<div class="ep ${H[Math.min(3, x.rank)]} o${i}" style="--c:${x.color}">${x.rank === 1 && !tie ? `<span class="ep-crown">${icon('crown')}</span>` : ''}<div class="ep-faces">${face(x)}</div>
    <b>${x.pvls ? esc(x.name) : nNm(x)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}<div class="ep-block"><span>${x.pts}<em> Pkt</em></span><i>${x.rank}</i></div></div>` : '<div class="ep empty"></div>')).join('')}</div>`;
  const more = rest ? E.filter((x) => !pod.includes(x)) : [];
  const conf = E[0]?.rank === 1 && !tie && E[0].pvl?.x?.includes('confetti') ? `<div class="ep-conf pvc${E[0].pvl.l || 0}">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${((i * 7) % 30) / 10}s;--r:${(i * 53) % 360}deg"></i>`).join('')}</div>` : ''; // Sieger-Konfetti (Pokal „Podest-Abonnent“ Gold)
  return conf + top + (more.length ? `<div class="ep-rest">${more.map((x) => `<div class="ep-row" style="--c:${x.color}"><span class="ep-n">${x.rank}</span>${face({ ...x, avs: (x.avs || []).slice(0, 1) })}<b>${x.pvls ? esc(x.name) : nNm(x)}</b><span class="ep-p">${x.pts}</span></div>`).join('')}</div>` : '');
}
function renderEndStage(s, label, extra = '') {
  const night = s.night && s.state === 'nfinal';
  const head = night ? frameTop(s, 'trophy', 'Gesamt', 'sieger', { chip: ftChip('Quiznacht', esc(s.night.title)) })
    : frameTop(s, 'trophy', 'End', 'stand', { chip: ftChip(esc(label || 'Spiel'), esc(s.title || '')) });
  return `<div class="endstage${endStill(s, 'end')}">${head}${endPodium(resultEntries(s))}${extra}</div>`;
}

// ---------- Blitzrunde ----------
// ---------- Turnier (K.-o.) ----------
const isK = (s) => s.settings?.mode === 'turnier';
const K_KIND = { quiz: ['circle-help', 'Wissensfrage'], guess: ['arrow-up-down', 'Schätzfrage'], pic: ['image', 'Bild erkennen'], blitz: ['zap', 'Blitz-Duell'] };
function kRoundName(k, r) { const left = k.total - r - 1; return left === 0 ? 'Finale' : left === 1 ? 'Halbfinale' : left === 2 ? 'Viertelfinale' : left === 3 ? 'Achtelfinale' : `Runde ${r + 1}`; }
const kTeam = (s, tid, name) => teamById(s, tid) || { name: name || '?', color: '#6b66c8' };
function renderKTop(s) {
  const k = s.k; if (!k) return '';
  return frameTop(s, 'swords', 'Tur', 'nier', { chip: ftChip(k.cur ? kRoundName(k, k.cur.r) : 'Turnierbaum', `Bis ${k.target} Punkte`) });
}
// Uhr fürs Aufdecken der Bild-Kacheln (Serverzeit → lokale Zeit)
let kClock = null;
function kSync(s) { const d = s?.k?.duel; kClock = d && s.state === 'kq' ? { el: d.sentAt - d.t0, recv: Date.now(), dur: d.dur } : null; }
const kOpenN = (n) => (kClock ? Math.min(n, 2 + Math.floor(((kClock.el + Date.now() - kClock.recv) / (kClock.dur * 0.8)) * (n - 2))) : 2); // ohne Uhr lieber zu als offen
setInterval(() => { document.querySelectorAll('[data-ktiles]').forEach((el) => { const n = el.children.length, o = kOpenN(n); [...el.children].forEach((t) => t.classList.toggle('open', Number(t.dataset.k) < o)); }); }, 250);
function kPicHtml(d, done) {
  const n = d.grid * d.grid, ord = pzOrder(n, d.seed), rank = []; ord.forEach((t, i) => (rank[t] = i));
  const peek = !done && d.correct != null; // nur der Gamemaster bekommt die Lösung schon während der Frage → darf durchschauen
  return `<div class="k-pic ${peek ? 'peek' : ''}"><div class="r-pz"><img src="${esc(d.image)}" alt="" draggable="false" oncontextmenu="return false"><div class="r-tiles" style="--g:${d.grid}" ${done ? '' : 'data-ktiles'}>${rank.map((r) => `<i data-k="${r}" class="${done || r < kOpenN(n) ? 'open' : ''}"></i>`).join('')}</div></div></div>`;
}
// Ein Kästchen im Turnierbaum
function kBox(s, m, now) {
  const row = (id, tid, nm, sc, ph) => !id ? `<div class="kb-p bye">${m.bye ? 'Freilos' : ph || '—'}</div>`
    : `<div class="kb-p ${m.w ? (m.w === id ? 'win' : 'out') : ''}">${avatar(kTeam(s, tid, nm), 'sm')}<b>${esc(nm)}</b>${m.bye ? '' : `<span>${sc}</span>`}</div>`;
  return `<div class="kb ${now ? 'now' : ''} ${m.bye ? 'isbye' : ''}">${row(m.a, m.ta, m.an, m.sa, m.pa)}${row(m.b, m.tb, m.bn, m.sb, m.pb)}</div>`;
}
// Richtiger Turnierbaum: je Runde eine Spalte, Paare werden mit Linien zum nächsten Duell verbunden
// (space-around in gleich hohen Spalten → jedes Duell steht genau mittig zwischen seinen beiden Vorgängern)
function renderKBracket(s) {
  const k = s.k, cols = [];
  for (let r = 0; r < k.total; r++) {
    let n0 = 0;
    const R = k.rounds[r] || Array.from({ length: k.rounds[0].length >> r }, () => ({ a: null, b: null, pa: `Sieger ${++n0 * 2 - 1}`, pb: `Sieger ${n0 * 2}` }));
    const box = (m, i) => `<div class="kslot ${r ? 'in' : ''}">${kBox(s, m, k.cur && k.cur.r === r && k.cur.m === i && s.state !== 'kbracket')}</div>`;
    const last = r === k.total - 1;
    const body = last ? `<div class="kpair solo">${box(R[0], 0)}</div>`
      : Array.from({ length: Math.ceil(R.length / 2) }, (_, j) => `<div class="kpair ${R[2 * j]?.w && R[2 * j + 1]?.w ? 'done' : ''}">${box(R[2 * j], 2 * j)}${R[2 * j + 1] ? box(R[2 * j + 1], 2 * j + 1) : ''}</div>`).join('');
    cols.push(`<div class="kcol ${last ? 'fin' : ''}"><small>${kRoundName(k, r)}</small><div class="kcol-in">${body}</div></div>`);
  }
  const champ = `<div class="kcol champ"><small>Sieger</small><div class="kcol-in"><div class="kpair solo"><div class="kslot in"><div class="kchamp ${k.champ ? 'on' : ''}">${icon('crown')}<b>${k.champ ? esc(k.champ) : '?'}</b></div></div></div></div></div>`;
  return `<div class="kbracket" style="--n:${k.rounds[0].length}">${cols.join('')}${champ}</div>`;
}
function kTipBar(k) {
  const t = k.tips; if (!t || !(t.a + t.b)) return '';
  const pa = Math.round((t.a / (t.a + t.b)) * 100);
  return `<div class="ktips"><span>${t.a}</span><div class="ktb"><i style="width:${pa}%"></i></div><span>${t.b}</span><small>${icon('vote')}Tipps</small></div>`;
}
function kPips(n, target) { return `<span class="kpips">${Array.from({ length: target }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`; }
// Kopfzeile im Duell: A [Punkte] gegen [Punkte] B
function kVsStrip(s, big) {
  const k = s.k, m = k.match; if (!m) return '';
  const d = k.duel, ans = d?.answered, live = s.state === 'kq';
  const side = (id, tid, nm, sc, a, cls) => `<div class="kv-side ${cls} ${m.w === id ? 'win' : ''}">${avatar(kTeam(s, tid, nm), big ? 'xl' : '')}<div><b class="${String(nm).length > 14 ? 'xlong' : String(nm).length > 9 ? 'long' : ''}">${esc(nm)}</b>${kPips(sc, k.target)}</div>${live && d.kind !== 'blitz' && a ? `<span class="kin">${icon('check')}</span>` : ''}</div>`;
  return `<div class="kvs ${big ? 'big' : ''}">${side(m.a, m.ta, m.an, m.sa, ans?.a, 'l')}<div class="kv-mid"><b>${m.sa}<i>:</i>${m.sb}</b><small>VS</small></div>${side(m.b, m.tb, m.bn, m.sb, ans?.b, 'r')}</div>`;
}
function renderKDuel(s, { role = 'board', peek = true } = {}) {
  const k = s.k, d = k.duel, m = k.match; if (!d) return '';
  const show = s.state === 'kqshow', [ic, lbl] = K_KIND[d.kind];
  const head = `<div class="kkind">${icon(ic)}<b>${lbl}</b><small>Frage ${d.n}</small></div>`;
  let body = '';
  const who = (i) => !d.picks ? '' : [[d.picks.a, m.an, m.ta], [d.picks.b, m.bn, m.tb]].filter(([p]) => p && p.c === i).map(([, n, t]) => `<i style="--c:${teamById(s, t)?.color || '#6b66c8'}">${esc(n)}</i>`).join('');
  const opts = () => `<div class="opts m-opts k-opts">${d.options.map((o, i) => { const w = show || role === 'host' ? who(i) : '';
    return `<div class="opt m-opt ${show && i === d.correct ? 'right' : show ? 'wrong' : ''} ${!show && role === 'host' && peek && i === d.correct ? 'peek' : ''}"><b>${LETTERS[i]}</b><span class="m-ot">${esc(o)}</span>${w ? `<span class="m-who">${w}</span>` : ''}</div>`; }).join('')}</div>`;
  if (d.kind === 'quiz') body = `<div class="m-q"><b>${esc(d.text)}</b></div>${opts()}`;
  else if (d.kind === 'pic') body = `<div class="k-picrow">${kPicHtml(d, show)}${opts()}</div>`;
  else if (d.kind === 'guess') {
    const fmt = (v) => nfmt(v);
    const g = (p, n) => (show || role === 'host') && p ? `<div class="kg"><small>${esc(n)}</small><b>${fmt(p.v)}</b>${show ? `<span>${fmt(Math.abs(p.v - d.value))} daneben</span>` : ''}</div>` : `<div class="kg wait"><small>${esc(n)}</small><b>${show ? '–' : '?'}</b></div>`;
    body = `<div class="m-q"><b>${esc(d.text)}</b>${d.unit ? `<small class="kunit">in ${esc(d.unit)}</small>` : ''}</div><div class="kguess">${g(d.picks?.a, m.an)}${show ? `<div class="kg right"><small>Richtig</small><b>${fmt(d.value)}</b><span>${esc(d.unit || '')}</span></div>` : ''}${g(d.picks?.b, m.bn)}</div>`;
  } else {
    const B = d.blitz || { a: {}, b: {} }, mx = Math.max(5, B.a.ok || 0, B.b.ok || 0);
    const lane = (x, n, t) => `<div class="b-lane" style="--c:${teamById(s, t)?.color || '#6b66c8'};--w:${(((x.ok || 0) / mx) * 100).toFixed(1)}%"><span class="b-pos"></span>${avatar(kTeam(s, t, n), 'sm')}<b>${esc(n)}</b><div class="b-bar"><i></i></div><span class="b-ok">${icon('check')}${x.ok || 0}</span><span class="b-bad">${icon('x')}${x.bad || 0}</span></div>`;
    body = `<div class="kblitz"><p>Beide beantworten am Handy so viele Blitzfragen wie möglich – mehr Richtige holt den Punkt.</p><div class="b-race">${lane(B.a, m.an, m.ta)}${lane(B.b, m.bn, m.tb)}</div></div>`;
  }
  const res = show && d.res ? `<div class="kres ${d.res.pt ? '' : 'none'}">${d.res.pt ? `${icon('check')}<b>${esc(d.res.pt === m.a ? m.an : m.bn)}</b> holt den Punkt` : `${icon('x')}Kein Punkt`}<small>${esc(d.res.note)}</small></div>` : '';
  return `${kVsStrip(s)}${head}${body}${res}`;
}
function renderKStage(s, { role = 'board', peek = true } = {}) {
  const k = s.k; if (!k) return '';
  if (s.state === 'kbracket') {
    const nx = k.rounds.flatMap((R, r) => R.map((m, i) => ({ m, r, i }))).find((x) => !x.m.w && x.m.a && x.m.b);
    return `${renderKBracket(s)}<div class="knext">${nx ? `Als Nächstes: <b>${esc(nx.m.an)}</b> gegen <b>${esc(nx.m.bn)}</b> · ${kRoundName(k, nx.r)}` : 'Gleich geht\'s weiter'}</div>`;
  }
  if (s.state === 'kvs') return `<div class="kvs-wrap"><small class="keye">${kRoundName(k, k.cur.r)} · Duell</small>${kVsStrip(s, true)}<p class="khow">Wer zuerst <b>${k.target} Punkte</b> hat, kommt weiter. Gemischte Fragen: ${k.kinds.map((x) => K_KIND[x][1]).join(', ')}.</p>${kTipBar(k)}<div class="knote">${icon('vote')}Alle anderen tippen jetzt am Handy, wer gewinnt</div></div>`;
  if (s.state === 'kq' || s.state === 'kqshow') return `<div class="kduel">${renderKDuel(s, { role, peek })}</div>`;
  if (s.state === 'kwin') { const m = k.match, w = m.w === m.a ? [m.an, m.ta] : [m.bn, m.tb], fin = k.cur.r === k.total - 1;
    return `<div class="kwin">${avatar(kTeam(s, w[1], w[0]), 'xxl')}<small>${fin ? 'Turniersieger' : kRoundName(k, k.cur.r)}</small><b>${esc(w[0])}</b><span>${fin ? 'gewinnt das Turnier!' : 'kommt weiter'} · ${Math.max(m.sa, m.sb)}:${Math.min(m.sa, m.sb)}</span>${kTipBar(k)}</div>`; }
  return '';
}
function kTipperHtml(k) {
  return k?.tipBoard?.length ? `<div class="ktipper">${icon('vote')}<small>Bester Tipper</small><b>${esc(k.tipBoard[0].name)}</b><span>${k.tipBoard[0].n} ${k.tipBoard[0].n === 1 ? "richtiger Tipp" : "richtige Tipps"}</span></div>` : '';
}
const isB = (s) => s.settings?.mode === 'blitz';
function renderBTop(s) {
  const b = s.b; if (!b) return '';
  return frameTop(s, 'zap', 'Blitz', 'runde', { chip: ftChip('Durchgang', `${b.r + 1} / ${b.rounds}`) });
}
// Wettrennen: jede Zeile ein Spieler, der Balken wächst mit den richtigen Antworten
function renderBStage(s) {
  const b = s.b; if (!b) return '';
  if (s.state === 'bready') return `<div class="b-intro"><span class="b-big">${b.dur}<small>Sek.</small></span><div><b>Durchgang ${b.r + 1} von ${b.rounds}</b>
    <p>So viele Fragen wie möglich – jeder bekommt eigene. Richtig = +1, falsch = −1 und 1,5 s Pause.</p></div></div>`;
  const pts = (p) => p.pts ?? p.ok - p.bad, rows = [...b.players].sort((x, y) => pts(y) - pts(x) || y.ok - x.ok), max = Math.max(5, ...rows.map(pts));
  const race = `<div class="b-race">${rows.map((p, i) => { const t = teamById(s, p.teamId);
    return `<div class="b-lane" style="--c:${t?.color || '#6b66c8'};--w:${((Math.max(0, pts(p)) / max) * 100).toFixed(1)}%"><span class="b-pos">${i + 1}</span>${avatar(t || { name: p.name, color: '#6b66c8' }, 'sm')}<b>${esc(p.name)}</b>
      <div class="b-bar"><i></i></div><span class="b-ok">${icon('check')}${p.ok}</span><span class="b-bad">${icon('x')}${p.bad}</span></div>`; }).join('')}</div>`;
  const feed = s.state === 'bplay' && b.feed.length ? `<div class="b-feed">${b.feed.slice().reverse().map((f) => `<span class="${f.ok ? 'ok' : 'bad'}"><i></i>${esc(f.name)}</span>`).join('')}</div>` : '';
  const best = s.state !== 'bplay' && b.best ? `<div class="b-best">${icon('zap')}<span>Schnellste richtige Antwort: <b>${esc(b.best.name)}</b> in ${(b.best.ms / 1000).toFixed(1).replace('.', ',')} s</span></div>` : '';
  return `${race}${feed}${best}`;
}

// ---------- Einladungskarte für eine geplante Quiznacht (1600×900, zum Teilen in Discord) ----------
function inviteSvg(P, fonts = {}) {
  const W = 1600, H = 900, X = (t) => esc(String(t ?? ''));
  const cut = (t, n) => { t = String(t ?? ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const font = (n, d) => (d ? `@font-face{font-family:'${n}';src:url(data:font/woff2;base64,${d}) format('woff2')}` : '');
  const day = P.date ? new Date(P.date + 'T00:00').toLocaleDateString('de-AT', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Termin folgt';
  const games = (P.plan || []).slice(0, 8);
  const tl = String(P.title || 'Quiznacht').toUpperCase(), ts = Math.min(120, Math.floor(1300 / Math.max(6, tl.length) * 1.7));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><style>${font('QD', fonts.display)}${font('QL', fonts.label)}</style>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b52"/><stop offset=".55" stop-color="#13112e"/><stop offset="1" stop-color="#0b0a1f"/></linearGradient>
<radialGradient id="l1" cx=".2" cy=".75" r=".6"><stop offset="0" stop-color="#3346f0" stop-opacity=".5"/><stop offset="1" stop-color="#3346f0" stop-opacity="0"/></radialGradient>
<radialGradient id="l2" cx=".85" cy=".1" r=".55"><stop offset="0" stop-color="#ffd23f" stop-opacity=".22"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#l1)"/><rect width="${W}" height="${H}" fill="url(#l2)"/>
<g transform="translate(70 52) scale(2.2)"><path d="M6 0h10l-6 22H0z" fill="#ffd23f"/><path d="M19 0h11l-6 22H13z" fill="#3346f0"/></g>
<text x="150" y="94" font-family="QD" font-size="40" fill="#fff">QUIZ<tspan fill="#ffd23f">/</tspan>PARTY</text>
<text x="${W - 70}" y="92" font-family="QL" font-size="24" letter-spacing="6" text-anchor="end" fill="#ffd23f">EINLADUNG</text>
<text x="70" y="250" font-family="QL" font-size="30" letter-spacing="5" fill="#8b86c8">${X(P.motto ? 'MOTTO: ' + String(P.motto).toUpperCase() : 'IHR SEID EINGELADEN ZUR')}</text>
<text x="66" y="${250 + ts}" font-family="QD" font-style="italic" font-size="${ts}" fill="#fff"${tl.length * ts * 0.52 > 900 ? ' textLength="900" lengthAdjust="spacingAndGlyphs"' : ''}>${X(cut(tl, 34))}</text>
<g transform="translate(70 ${330 + ts})"><path d="M14 0h500l-14 96H0z" fill="#ffd23f"/>
<text x="34" y="44" font-family="QL" font-size="26" fill="#13112e">${X(day.toUpperCase())}</text><text x="34" y="80" font-family="QD" font-size="34" fill="#13112e">${X(P.time ? P.time + ' UHR' : 'UHRZEIT FOLGT')}</text></g>
${P.note ? `<text x="70" y="${470 + ts}" font-family="QL" font-size="26" fill="#c9c6ee">${X(cut(P.note, 70))}</text>` : ''}
<text x="70" y="${H - 60}" font-family="QL" font-size="24" letter-spacing="3" fill="#8b86c8">PIN KOMMT, SOBALD DIE LOBBY OFFEN IST</text>
${games.length ? `<g transform="translate(1010 200)"><text x="0" y="0" font-family="QL" font-size="26" letter-spacing="5" fill="#ffd23f">DAS ERWARTET EUCH</text>
${games.map((x, i) => `<g transform="translate(0 ${40 + i * 70})"><path d="M10 0h510l-10 56H0z" fill="#2a2670"/><text x="28" y="38" font-family="QD" font-size="28" fill="#ffd23f">${i + 1}</text><text x="70" y="38" font-family="QD" font-size="28" fill="#fff"${String(x.kind).length * 15 > 430 ? ' textLength="430" lengthAdjust="spacingAndGlyphs"' : ''}>${X(String(x.kind).toUpperCase())}</text></g>`).join('')}
${(P.plan || []).length > 8 ? `<text x="0" y="${40 + 8 * 70 + 30}" font-family="QL" font-size="24" fill="#8b86c8">… und ${(P.plan || []).length - 8} mehr</text>` : ''}</g>` : ''}
</svg>`;
}
async function invitePng(P) {
  await resFonts();
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('Bild ließ sich nicht zeichnen')); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(inviteSvg(P, RES_FONTS)); });
  const c = document.createElement('canvas'); c.width = 1600; c.height = 900; c.getContext('2d').drawImage(img, 0, 0);
  return c.toDataURL('image/png');
}


// Shop-Begleiter & Effekte: Bei jedem neuen Spielstand wird die Ansicht neu gezeichnet und die Endlos-Animation finge von vorne an (ISS sprang zurück).
// Deshalb laufen alle nach derselben Uhr weiter – vor dem ersten Bild gesetzt, also ohne Sprung.
(() => {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined' || !document.getAnimations) return;
  const sync = (ms) => { for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType !== 1) continue;
    for (const x of n.matches('.shx') ? [n] : n.querySelectorAll('.shx')) for (const a of x.getAnimations({ subtree: true })) if (a.effect?.getTiming().iterations === Infinity) a.startTime = 0; } };
  const start = () => new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

// Offenes Fenster (Statistik, Vitrine, Titel, Gamemaster …) → Seite dahinter scrollt nicht mit
(() => {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  const SEL = '.rulesov, .pairov';
  const upd = () => document.documentElement.classList.toggle('ovlock', !!document.querySelector(SEL));
  const start = () => { new MutationObserver(upd).observe(document.body, { childList: true, subtree: true }); upd(); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

// ---------- Übersicht aller Avatar-Teile (Knopf „Avatar-Teile“; [data-avparts] öffnet sie überall) ----------
function avPartsHtml() {
  const base = { s: 0, c: 8, e: 0, m: 0, h: 0 }, lock = Object.fromEntries(AV_SECRET.map(([k, i, key]) => [k + i, key]));
  const gold = new Set(['av-gcrown', 'av-laurel', 'av-diadem', 'av-gglass', 'av-laser', 'av-ggrin']);
  const tile = (av, name, key) => `<div class="avp-t ${key ? (gold.has(key) ? 'gold' : 'egg') : ''}"><span class="avp-av">${avatarSvg(av)}</span><b>${esc(name)}</b>${key ? `<small>${icon(gold.has(key) ? 'award' : 'sparkles')}${esc(AV_LOCK_HOW[key] || 'geheim')}</small>` : ''}</div>`;
  const sec = (k, title) => `<section class="avp-sec"><h4>${title} <small>${AV_PARTS[k].length}</small></h4><div class="avp-grid">${AV_PARTS[k].map((n, i) => tile({ ...base, ...(k === 'h' ? {} : {}), [k]: i }, n, lock[k + i])).join('')}</div></section>`;
  const cols = `<section class="avp-sec"><h4>Farben <small>${AV_COLORS.length}</small></h4><div class="avp-cols">${AV_COLORS.map((c) => `<span style="background:${c}"></span>`).join('')}</div></section>`;
  return `<div class="card avp-box"><div class="avp-head"><div><div class="eyebrow">Avatar-Baukasten</div><h3>Alle Avatar-Teile</h3></div><span class="spacer"></span>
    <span class="avp-leg"><i class="gold"></i>Gold-Teil <i class="egg"></i>Easter-Egg-Teil</span><button class="ghost icon" data-avpx title="Schließen">${icon('x')}</button></div>
    <div class="avp-body">${sec('s', 'Formen')}${cols}${sec('e', 'Augen')}${sec('m', 'Münder')}${sec('h', 'Kopf')}
    <p class="subtle">Gold- und Easter-Egg-Teile sind gesperrt, bis man sie freigeschaltet hat (darunter steht wie). Der Gamemaster darf alle sofort nehmen.</p></div></div>`;
}
function avPartsShow() {
  document.querySelector('.avpov')?.remove();
  const ov = document.createElement('div'); ov.className = 'rulesov avpov'; ov.innerHTML = avPartsHtml(); document.body.appendChild(ov);
  const close = () => { ov.remove(); removeEventListener('keydown', onEsc, true); };
  const onEsc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  addEventListener('keydown', onEsc, true);
  ov.addEventListener('click', (e) => { if (e.target === ov || e.target.closest('[data-avpx]')) close(); });
}
document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-avparts]'); if (b) { e.preventDefault(); avPartsShow(); } });

// Statistik-Fenster: Reiter Übersicht / Titel
document.addEventListener('click', (e) => { const b = e.target.closest('[data-sttab]'); if (!b) return; const card = b.closest('.statcard'); if (!card) return;
  card.querySelectorAll('[data-sttab]').forEach((x) => x.classList.toggle('on', x === b)); card.querySelectorAll('.st-pane').forEach((x) => x.classList.toggle('on', x.dataset.pane === b.dataset.sttab)); });

// ---------- Anlass-Deko (Silvester, Fasching, Ostern, Sommer, Halloween, Geburtstag, Saisonfinale, Jubiläum) ----------
// Weihnachten läuft über CSS (style.css). Hier: Hintergrund-Szene (hinter allem), Leiste oben, fallende Teilchen (vorne, durchsichtig, nicht klickbar).
const QD = (() => {
  let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const conf = (n, cols, W = 1600, H = 900) => many(n, () => { const c = cols[Math.floor(R() * cols.length)], x = R() * W, y = R() * H, r = R() * 180; return R() < .55 ? `<rect x="${x | 0}" y="${y | 0}" width="${(5 + R() * 7) | 0}" height="${(3 + R() * 3) | 0}" fill="${c}" transform="rotate(${r | 0} ${x | 0} ${y | 0})"/>` : `<circle cx="${x | 0}" cy="${y | 0}" r="${(1.5 + R() * 3).toFixed(1)}" fill="${c}"/>`; });
  const burst = (cx, cy, rad, col, n = 24) => many(n, (i) => { const a = i / n * Math.PI * 2, r1 = rad * .25, r2 = rad * (.8 + R() * .3); return `<line x1="${(cx + Math.cos(a) * r1) | 0}" y1="${(cy + Math.sin(a) * r1) | 0}" x2="${(cx + Math.cos(a) * r2) | 0}" y2="${(cy + Math.sin(a) * r2) | 0}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${(cx + Math.cos(a) * (r2 + 6)) | 0}" cy="${(cy + Math.sin(a) * (r2 + 6)) | 0}" r="2.4" fill="${col}"/>`; }) + `<circle cx="${cx}" cy="${cy}" r="${rad * 1.25}" fill="${col}" opacity=".08"/>`;
  const sparkle = (n, col, W = 1600, H = 900) => many(n, () => { const x = R() * W, y = R() * H, s = 2 + R() * 6; return `<path d="M${x | 0} ${(y - s) | 0}L${(x + s * .3) | 0} ${(y - s * .3) | 0}L${(x + s) | 0} ${y | 0}L${(x + s * .3) | 0} ${(y + s * .3) | 0}L${x | 0} ${(y + s) | 0}L${(x - s * .3) | 0} ${(y + s * .3) | 0}L${(x - s) | 0} ${y | 0}L${(x - s * .3) | 0} ${(y - s * .3) | 0}Z" fill="${col}" opacity="${(.35 + R() * .6).toFixed(2)}"/>`; });
  const egg = (x, y, s, c1, c2) => `<g transform="translate(${x} ${y}) rotate(${(R() * 30 - 15) | 0})"><ellipse rx="${s * .72}" ry="${s}" fill="${c1}"/><path d="M${-s * .7} ${-s * .1} q${s * .35} ${-s * .25} ${s * .7} 0 t${s * .7} 0" stroke="${c2}" stroke-width="${s * .16}" fill="none"/><path d="M${-s * .62} ${s * .35} l${s * .3} ${-s * .2} l${s * .3} ${s * .2} l${s * .3} ${-s * .2} l${s * .3} ${s * .2}" stroke="#fff" stroke-width="${s * .1}" fill="none" opacity=".8"/></g>`;
  const flower = (x, y, s, c) => `<g transform="translate(${x} ${y})">${many(5, (i) => `<ellipse rx="${s * .45}" ry="${s * .8}" fill="${c}" transform="rotate(${i * 72}) translate(0 ${-s * .7})"/>`)}<circle r="${s * .45}" fill="#ffd34d"/></g>`;
  const bat = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 C-6 -8 -16 -8 -24 -2 C-20 -2 -18 2 -18 5 C-14 2 -10 3 -8 6 C-6 3 -3 2 0 4 C3 2 6 3 8 6 C10 3 14 2 18 5 C18 2 20 -2 24 -2 C16 -8 6 -8 0 0Z" fill="#0b0410"/>`;
  const pumpkin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-12" cy="0" rx="14" ry="16" fill="#d9651a"/><ellipse cx="12" cy="0" rx="14" ry="16" fill="#d9651a"/><ellipse cx="0" cy="0" rx="14" ry="17" fill="#f07f1f"/><rect x="-2" y="-22" width="4" height="8" fill="#3d6b1e" rx="1"/><path d="M-12 -4 l5 -6 l5 6z M2 -4 l5 -6 l5 6z" fill="#ffd34d"/><path d="M-12 6 q12 10 24 0 l-4 2 -4 -3 -4 3 -4 -3 -4 3z" fill="#ffd34d"/></g>`;
  const balloon = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 34 q6 20 -4 40 q-8 16 2 30" stroke="#ffffff88" stroke-width="1.4" fill="none"/><ellipse cx="0" cy="0" rx="24" ry="30" fill="${c}"/><ellipse cx="-8" cy="-10" rx="6" ry="9" fill="#fff" opacity=".35"/><path d="M-4 29 l4 6 l4 -6z" fill="${c}"/></g>`;
  const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#140a1c"><path d="M-6 0 C-2 -60 4 -120 14 -170 L22 -168 C12 -118 8 -60 6 0Z"/>${[[-70, -150], [70, -150], [-60, -185], [60, -185], [0, -210]].map(([dx, dy]) => `<path d="M18 -170 Q${dx / 2 + 18} ${dy - 30} ${dx + 18} ${dy + 20} Q${dx / 2 + 18} ${dy - 10} 18 -165Z"/>`).join('')}</g>`;
  const svg = (inner, vb = '0 0 1600 900', par = 'xMidYMid slice') => `<svg viewBox="${vb}" preserveAspectRatio="${par}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const pennants = (cols) => { let p = `<path d="M-10 4 Q400 40 810 4" stroke="#ffffff88" stroke-width="2" fill="none"/>`; for (let i = 0; i < 21; i++) { const x = 4 + i * 38, t = x / 800, y = 4 + 36 * 4 * t * (1 - t) * .5; p += `<path d="M${x} ${y | 0} L${x + 28} ${(y + 1) | 0} L${x + 14} ${(y + 26) | 0} Z" fill="${cols[i % cols.length]}"/>`; } return p; };
  // je Anlass: bg = Farbverlauf, back = Szene (SVG), top = Leiste oben (SVG, 800×40, wiederholt), fall = Teilchen (SVG 1600×900, läuft nach unten), drift = Teilchen treiben seitlich
  const T = {
    silvester: { bg: 'radial-gradient(ellipse at 50% 120%, #2a1a4a 0%, #0b0b1e 55%, #03030a 100%)',
      back: () => svg(sparkle(80, '#fff') + `<g opacity=".55">${burst(170, 150, 90, '#ffd166') + burst(1430, 130, 110, '#ff5fa2') + burst(1300, 520, 70, '#5ee0ff') + burst(260, 600, 60, '#b388ff') + burst(800, 90, 55, '#7dff9a')}</g>`),
      top: () => svg(`<rect width="800" height="10" fill="#000"/>${many(16, (i) => `<path d="M${i * 50 + 10} 0 q12 18 0 32" stroke="${['#ffd166', '#d9d9d9', '#e8b04a'][i % 3]}" stroke-width="5" fill="none"/>`)}`, '0 0 800 40', 'none'),
      fall: () => svg(conf(120, ['#ffd166', '#fff3c4', '#e8b04a'])) },
    fasching: { bg: 'radial-gradient(circle at 20% 20%, #6a1bb0 0, transparent 45%), radial-gradient(circle at 80% 70%, #0a8fb0 0, transparent 45%), radial-gradient(circle at 50% 50%, #b0227a 0, transparent 60%), #24093f',
      back: () => svg(many(6, (i) => { const x = i < 3 ? 40 + i * 70 : 1360 + (i - 3) * 70; return `<path d="M${x} -10 C${x + 70} 120 ${x - 70} 260 ${x + 20} 400 S${x + 90} 620 ${x + 10} 920" stroke="${['#ffd23f', '#3ef0b0', '#ff5d5d', '#5ab0ff'][i % 4]}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`; })),
      fall: () => svg(conf(200, ['#ffd23f', '#3ef0b0', '#ff5d5d', '#5ab0ff', '#ff3ea5', '#fff'])) },
    ostern: { bg: 'linear-gradient(#1e2a5a 0%, #3a3a7a 45%, #5a4a8a 75%, #2f5a3a 100%)',
      back: () => svg(many(5, (i) => `<ellipse cx="${120 + i * 340}" cy="${110 + (i % 2) * 70}" rx="120" ry="34" fill="#fff" opacity=".12"/>`) + `<path d="M0 820 Q200 780 400 815 T800 805 T1200 818 T1600 800 V900 H0Z" fill="#4f9a3c"/><path d="M0 855 Q260 830 520 850 T1040 846 T1600 848 V900 H0Z" fill="#3f8a2f"/>` + many(110, () => { const x = R() * 1600; return `<path d="M${x | 0} 860 l${(R() * 8 - 4) | 0} -${(16 + R() * 18) | 0}" stroke="#3d7f2a" stroke-width="2"/>`; }) + egg(120, 830, 24, '#ff8fb8', '#ffd34d') + egg(360, 845, 19, '#8fd0ff', '#ff6f91') + egg(1220, 832, 22, '#c4a0ff', '#7ee08a') + egg(1470, 846, 18, '#ffd34d', '#5ab0ff') + flower(60, 865, 11, '#fff') + flower(640, 872, 10, '#ffb3d1') + flower(980, 866, 11, '#fff') + flower(1560, 870, 10, '#c4a0ff')),
      top: () => svg(`<path d="M-10 4 Q400 30 810 4" stroke="#6fbf52" stroke-width="3" fill="none"/>` + many(13, (i) => { const x = 20 + i * 62, t = x / 800; return flower(x, (4 + 26 * 4 * t * (1 - t) * .5) | 0, 9, ['#fff', '#ffb3d1', '#c4a0ff', '#ffe27a'][i % 4]); }), '0 0 800 40', 'none'),
      fall: () => svg(many(40, () => `<ellipse cx="${(R() * 1600) | 0}" cy="${(R() * 900) | 0}" rx="5" ry="3" fill="#ffc6dd" transform="rotate(${(R() * 180) | 0} 0 0)"/>`)) },
    sommer: { bg: 'linear-gradient(#1c0f45 0%, #5a1f62 38%, #b4405a 62%, #e0753d 78%, #0d4f75 80%, #083a58 100%)',
      back: () => svg(`<circle cx="800" cy="720" r="170" fill="#ffd27a" opacity=".55"/><circle cx="800" cy="720" r="260" fill="#ffd27a" opacity=".08"/><rect x="0" y="720" width="1600" height="180" fill="#0b4c72"/>` + many(14, (i) => `<path d="M${(R() * 1600) | 0} ${736 + i * 9} h${(40 + R() * 120) | 0}" stroke="#ffd9a0" stroke-width="2" opacity="${(.5 - i * .03).toFixed(2)}"/>`) + `<path d="M0 860 Q400 840 800 860 T1600 856 V900 H0Z" fill="#c9a26a"/>` + palm(110, 870, 1.6) + palm(1500, 870, 1.4) + palm(1380, 870, .95) + many(40, () => `<circle cx="${(R() * 1600) | 0}" cy="${(R() * 600) | 0}" r="${(1 + R() * 2).toFixed(1)}" fill="#fff" opacity="${(R() * .5).toFixed(2)}"/>`)) },
    halloween: { bg: 'radial-gradient(circle at 80% 18%, #3a2a5e 0, #1a0c2a 38%, #07030c 100%)',
      back: () => svg(`<circle cx="1300" cy="170" r="90" fill="#f4e7b8" opacity=".85"/><circle cx="1272" cy="150" r="14" fill="#d9c98f" opacity=".85"/><circle cx="1330" cy="200" r="10" fill="#d9c98f" opacity=".85"/><circle cx="1300" cy="170" r="170" fill="#f4e7b8" opacity=".06"/>` + many(7, (i) => `<path d="M0 0 L${(260 * Math.cos(i * Math.PI / 12)) | 0} ${(260 * Math.sin(i * Math.PI / 12)) | 0}" stroke="#ffffff26" stroke-width="1.2"/>`) + many(5, (k) => { const r = 45 + k * 45; let d = ''; for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 12; d += (i ? `Q${((r - 10) * Math.cos(a - Math.PI / 24)) | 0} ${((r - 10) * Math.sin(a - Math.PI / 24)) | 0} ` : 'M') + `${(r * Math.cos(a)) | 0} ${(r * Math.sin(a)) | 0} `; } return `<path d="${d}" stroke="#ffffff26" fill="none" stroke-width="1.2"/>`; }) + `<path d="M0 870 Q300 820 600 860 T1600 850 V900H0Z" fill="#05020a"/>` + pumpkin(110, 850, 2) + pumpkin(230, 862, 1.4) + pumpkin(1490, 850, 1.9) + many(5, (i) => `<ellipse cx="${i * 380}" cy="${800 + (i % 2) * 30}" rx="380" ry="40" fill="#b9a6d8" opacity=".07"/>`)),
      drift: () => svg(bat(1100, 140, 2) + bat(1480, 300, 1.5) + bat(950, 260, 1.1) + bat(230, 160, 1.7) + bat(500, 90, 1.1)) },
    geburtstag: { bg: 'radial-gradient(circle at 50% 30%, #2450b8 0, #13265e 55%, #0a1333 100%)',
      back: () => svg(balloon(90, 360, 1.8, '#ff5d8f') + balloon(180, 520, 1.5, '#ffd23f') + balloon(70, 660, 1.3, '#5ab0ff') + balloon(1510, 380, 1.8, '#3ef0b0') + balloon(1420, 540, 1.5, '#b388ff') + balloon(1530, 690, 1.3, '#ff5d8f')),
      top: () => svg(pennants(['#ff5d8f', '#ffd23f', '#3ef0b0', '#5ab0ff', '#b388ff']), '0 0 800 40', 'none'),
      fall: () => svg(conf(110, ['#ff5d8f', '#ffd23f', '#3ef0b0', '#5ab0ff', '#fff'])) },
    finale: { bg: 'radial-gradient(ellipse at 50% 110%, #3a2b08 0, #0d0b06 55%, #000 100%)',
      back: () => svg(`<defs><linearGradient id="qdb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b8" stop-opacity=".28"/><stop offset="1" stop-color="#fff2b8" stop-opacity="0"/></linearGradient></defs><path d="M200 -10 L60 900 L500 900Z" fill="url(#qdb)"/><path d="M1400 -10 L1100 900 L1540 900Z" fill="url(#qdb)"/><path d="M800 -10 L640 900 L960 900Z" fill="url(#qdb)" opacity=".5"/>` + sparkle(110, '#f4c542')),
      fall: () => svg(conf(60, ['#f4c542', '#fff1b0', '#b8892a'])) },
    jubilaeum: { bg: 'radial-gradient(circle at 50% 40%, #0f5a8a 0, #082a4a 50%, #030d1a 100%)',
      back: () => svg(many(16, (i) => `<path d="M${i * 105} -20 C${i * 105 + 90} 200 ${i * 105 - 90} 440 ${i * 105 + 30} 920" stroke="${i % 2 ? '#5ee0ff' : '#f4c542'}" stroke-width="14" fill="none" opacity=".09"/>`) + sparkle(70, '#fff')),
      fall: () => svg(conf(70, ['#5ee0ff', '#f4c542', '#fff'])) },
  };
  return { T, R: (s) => { sd = s; } };
})();
function themeDeco(t) {
  const want = t && QD.T[t.preset] ? t.preset : '', bgOwn = !!t?.bg, key = want + '|' + bgOwn;
  let el = document.getElementById('qpDeco');
  if (want && !bgOwn) document.documentElement.dataset.qdeco = '1'; else delete document.documentElement.dataset.qdeco;
  if (!want) { el?.remove(); document.getElementById('qpDecoF')?.remove(); return; }
  if (el && el.dataset.k === key) return;
  el?.remove(); document.getElementById('qpDecoF')?.remove();
  const d = QD.T[want], mk = (id, html) => { const e = document.createElement('div'); e.id = id; e.innerHTML = html; return e; };
  QD.R(want.length * 9973 + 7);
  const back = mk('qpDeco', `${bgOwn ? '' : `<div class="qd-bg" style="background:${d.bg}"></div>`}${d.back ? `<div class="qd-back">${d.back()}</div>` : ''}`);
  back.dataset.k = key; back.className = 'qd qd-' + want;
  const front = mk('qpDecoF', `${d.top ? `<div class="qd-top" style="background-image:url('data:image/svg+xml,${encodeURIComponent(d.top())}')"></div>` : ''}${d.fall ? `<div class="qd-fall"><div>${d.fall()}</div><div>${d.fall()}</div></div>` : ''}${d.drift ? `<div class="qd-drift">${d.drift()}</div>` : ''}`);
  front.className = 'qd-f qd-' + want;
  document.body.appendChild(back); document.body.appendChild(front);
}
(function () { // applyTheme erweitern (Deko + Favicon bleibt)
  const orig = applyTheme;
  applyTheme = function (t) { orig(t); try { if (document.body) themeDeco(t || {}); else document.addEventListener('DOMContentLoaded', () => themeDeco(t || {}), { once: true }); } catch {} };
})();
try { const t0 = JSON.parse(localStorage.getItem('qp-theme') || 'null'); if (t0) { if (document.body) themeDeco(t0); else document.addEventListener('DOMContentLoaded', () => themeDeco(t0), { once: true }); } } catch {}

// Anlass-Deko: Wimpel-/Lichterleiste nicht über die Kopfleiste legen, sondern direkt darunter
(function qdTopBelowBar() {
  if (typeof document === 'undefined') return;
  const place = () => {
    const h = [...document.querySelectorAll('.topbar, #hdr, #ui > .bar')].find((e) => e.offsetParent !== null && getComputedStyle(e).display !== 'none');
    const y = h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0;
    const r = document.documentElement.style; if (r.getPropertyValue('--qd-top') !== y + 'px') r.setProperty('--qd-top', y + 'px');
    const t = document.querySelector('#qpDecoF .qd-top'); if (t && t.style.top !== y + 'px') t.style.top = y + 'px';
  };
  setInterval(place, 700); addEventListener('resize', place); addEventListener('scroll', place, { passive: true });
})();
