/* =========================================================
   第1章 手工小鎮｜黏土剪紙素材（全部原創，用 SVG 程式繪製，不使用外部圖檔）
   CLAY.svg(名稱, 寬度[, 選項]) → SVG 字串
   ========================================================= */
(function(){
  'use strict';
  var uid = 0;
  /* 共用濾鏡與漸層：黏土雜點質感、亮面高光 */
  function ensureDefs(){
    if(document.getElementById('clay-defs')) return;
    var d = document.createElement('div');
    d.innerHTML = '<svg id="clay-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
      '<filter id="cl-tex" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="4" result="n"/>' +
      '<feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.05" result="dots"/>' +
      '<feComposite in="dots" in2="SourceGraphic" operator="in" result="d2"/>' +
      '<feComponentTransfer in="d2" result="d3"><feFuncA type="linear" slope=".16"/></feComponentTransfer>' +
      '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d3"/></feMerge></filter>' +
      '<radialGradient id="cl-shine" cx="32%" cy="26%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></radialGradient>' +
      '<pattern id="cl-card" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#C99B62"/><rect width="3" height="6" fill="#BE8F57"/></pattern>' +
      '</defs></svg>';
    (document.body || document.documentElement).appendChild(d.firstChild);
  }
  /* 黏土形狀：本色＋亮面 */
  function C(tag, a, color, extra){
    var at = Object.keys(a).map(function(k){ return k + '="' + a[k] + '"'; }).join(' ');
    return '<' + tag + ' ' + at + ' fill="' + color + '" filter="url(#cl-tex)"' + (extra || '') + '/>' +
           '<' + tag + ' ' + at + ' fill="url(#cl-shine)" pointer-events="none"/>';
  }
  function eye(x, y, r){ return '<g class="eye"><ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 1.25) + '" fill="#2B1D14"/><circle cx="' + (x + r * .35) + '" cy="' + (y - r * .45) + '" r="' + (r * .38) + '" fill="#fff"/></g>'; }
  function wrap(vb, w, inner, cls, label){
    ensureDefs();
    var p = vb.split(' '), h = Math.round(w * p[3] / p[2]);
    return '<svg class="clay ' + (cls || '') + '" viewBox="' + vb + '" width="' + w + '" height="' + h + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + inner + '</svg>';
  }
  function tape(x, y, w, rot){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="9" rx="1" fill="#FFE9A8" opacity=".85" transform="rotate(' + (rot || -6) + ' ' + (x + w / 2) + ' ' + (y + 4) + ')"/>'; }
  function cardboard(x, y, w, h, rx){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 4) + '" fill="url(#cl-card)"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 4) + '" fill="none" stroke="#9C7140" stroke-width="2"/>'; }
  function shadow(cx, cy, rx){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .18) + '" fill="#4A3426" opacity=".16"/>'; }
  function tree(x, y, s, c){ s = s || 1; c = c || '#5DB36B'; return '<rect x="' + (x - 3 * s) + '" y="' + (y - 4 * s) + '" width="' + (6 * s) + '" height="' + (22 * s) + '" rx="3" fill="#A0703E"/>' + C('circle', { cx:x, cy:y - 14 * s, r:16 * s }, c); }

  var S = {};

  /* ---------- 吉祥物：小泡泡（綠色黏土細胞） ---------- */
  S.pao = function(o){
    o = o || {};
    var mood = o.mood || 'happy';
    var mouth = mood === 'oops' ? '<path d="M52 74 q8 -6 16 0" stroke="#2B1D14" stroke-width="3" fill="none" stroke-linecap="round"/>'
              : mood === 'wow' ? '<ellipse cx="60" cy="74" rx="5" ry="6" fill="#2B1D14"/>'
              : '<path d="M50 70 q10 10 20 0" stroke="#2B1D14" stroke-width="3" fill="#C2413A" stroke-linecap="round"/>';
    return { vb:'0 0 120 120', inner:
      shadow(60, 112, 40) +
      C('path', { d:'M60 26 C92 24 108 46 106 72 C104 98 84 110 60 110 C34 110 14 98 14 72 C14 44 30 28 60 26Z' }, '#6CC07A') +
      C('circle', { cx:84, cy:88, r:9 }, '#8A5BC4') +                         // 細胞核
      '<circle cx="30" cy="60" r="3" fill="#A8E0B1"/><circle cx="92" cy="58" r="2.4" fill="#A8E0B1"/><circle cx="36" cy="92" r="2.4" fill="#A8E0B1"/>' +
      eye(46, 60, 6) + eye(74, 60, 6) +
      '<ellipse cx="36" cy="74" rx="7" ry="4" fill="#F28C8C" opacity=".55"/><ellipse cx="84" cy="74" rx="7" ry="4" fill="#F28C8C" opacity=".55"/>' + mouth +
      // 紙糊探險帽
      '<path d="M34 34 L60 4 L84 32 Z" fill="#F7C548"/><path d="M34 34 L60 4 L60 31 Z" fill="#F29A4A"/><path d="M28 34 q32 -10 62 -2" stroke="#E86A5C" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<circle cx="60" cy="5" r="5" fill="#E86A5C"/>' + tape(48, 16, 22, 12)
    };
  };
  /* ---------- 吉祥物：波吉博士（紙板顯微鏡機器人） ---------- */
  S.pogi = function(){
    return { vb:'0 0 120 130', inner:
      shadow(60, 124, 40) +
      cardboard(26, 92, 68, 28, 6) +                                   // 鏡座＝腳
      '<rect x="40" y="58" width="16" height="40" rx="4" fill="#8C6239"/>' +   // 鏡臂
      cardboard(30, 64, 60, 12, 3) +                                   // 載物臺
      '<rect x="56" y="18" width="22" height="44" rx="6" fill="#5AB4E5" transform="rotate(14 67 40)"/>' + // 鏡筒
      '<rect x="62" y="4" width="16" height="18" rx="4" fill="#2F86B8" transform="rotate(14 70 13)"/>' +
      '<circle cx="66" cy="38" r="11" fill="#fff" stroke="#2F86B8" stroke-width="3"/>' + eye(66, 38, 4.5) +
      '<circle cx="47" cy="70" r="5" fill="#F7C548"/>' +               // 調節輪
      '<path d="M28 74 q-16 -6 -14 -22" stroke="#9C7140" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="14" cy="50" r="6" fill="#F7C548"/>' +
      '<path d="M92 74 q14 -4 16 -18" stroke="#9C7140" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="108" cy="54" r="6" fill="#F7C548"/>' +
      '<path d="M54 112 q6 5 12 0" stroke="#4A3426" stroke-width="2.5" fill="none"/>' + tape(66, 84, 24, 8)
    };
  };

  /* ---------- 小鎮地點 ---------- */
  function house(color, roof, w){ w = w || 70; var x = 60 - w / 2;
    return C('rect', { x:x, y:52, width:w, height:38, rx:6 }, color) + '<rect x="' + (60 - 8) + '" y="66" width="16" height="24" rx="8" fill="#6B4A2E"/>' + (roof || ''); }
  S.bun = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    house('#FFF4DA', '', 74) + C('path', { d:'M18 56 C18 24 102 24 102 56 Z' }, '#FBF1DD') +
    '<path d="M36 40 q24 -14 48 0" stroke="#E8D6B0" stroke-width="3" fill="none"/><path d="M44 32 q16 -8 32 0" stroke="#E8D6B0" stroke-width="3" fill="none"/>' +
    '<circle cx="40" cy="72" r="6" fill="#F7C548"/><circle cx="80" cy="72" r="6" fill="#F7C548"/>' + '<path d="M88 30 q4 -10 0 -18 M96 34 q4 -10 0 -18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>' }; };
  S.garden = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 48) +
    C('path', { d:'M14 92 q46 -26 92 0 Z' }, '#7CC46B') +
    '<rect x="34" y="46" width="4" height="40" fill="#3F9A55"/><rect x="58" y="34" width="4" height="52" fill="#3F9A55"/><rect x="82" y="48" width="4" height="38" fill="#3F9A55"/>' +
    C('circle', { cx:36, cy:42, r:12 }, '#E86A5C') + C('circle', { cx:60, cy:30, r:14 }, '#F7C548') + C('circle', { cx:84, cy:44, r:12 }, '#A07CD6') +
    '<circle cx="36" cy="42" r="4" fill="#FFE9A8"/><circle cx="60" cy="30" r="5" fill="#E86A5C"/><circle cx="84" cy="44" r="4" fill="#FFE9A8"/>' +
    C('ellipse', { cx:22, cy:80, rx:10, ry:8 }, '#C98A4B') + '<circle cx="18" cy="72" r="4" fill="#C98A4B"/>' + eye(20, 79, 1.8) }; };
  S.cellhouse = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    C('path', { d:'M14 90 C10 40 38 18 60 18 C82 18 110 40 106 90 Z' }, '#5AB4E5') +
    C('path', { d:'M24 90 C22 50 42 30 60 30 C78 30 98 50 96 90 Z' }, '#BFE4F7') +
    C('circle', { cx:72, cy:54, r:12 }, '#8A5BC4') + C('ellipse', { cx:44, cy:66, rx:9, ry:5 }, '#F29A4A') + C('ellipse', { cx:82, cy:78, rx:7, ry:4 }, '#F29A4A') +
    '<rect x="50" y="70" width="18" height="20" rx="9" fill="#6B4A2E"/>' }; };
  S.pond = function(){ return { vb:'0 0 120 100', inner: shadow(60, 92, 50) +
    C('ellipse', { cx:60, cy:72, rx:50, ry:20 }, '#7FC8E8') + '<ellipse cx="60" cy="72" rx="38" ry="13" fill="#A9DDF2"/>' +
    '<path d="M60 18 C70 34 72 42 60 48 C48 42 50 34 60 18Z" fill="#A07CD6"/>' +
    '<path d="M44 72 q16 -10 32 0" stroke="#A07CD6" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>' +
    C('ellipse', { cx:22, cy:62, rx:10, ry:5 }, '#5DB36B') + C('ellipse', { cx:98, cy:76, rx:9, ry:4 }, '#5DB36B') + '<circle cx="96" cy="72" r="3" fill="#F28C8C"/>' }; };
  S.blocks = function(){ return { vb:'0 0 120 100', inner: shadow(60, 95, 44) +
    C('rect', { x:24, y:72, width:72, height:20, rx:4 }, '#F29A4A') + C('rect', { x:30, y:54, width:60, height:18, rx:4 }, '#E86A5C') +
    C('rect', { x:36, y:37, width:48, height:17, rx:4 }, '#F7C548') + C('rect', { x:42, y:21, width:36, height:16, rx:4 }, '#6CC07A') + C('rect', { x:48, y:6, width:24, height:15, rx:4 }, '#5AB4E5') +
    '<g fill="#fff" opacity=".8"><rect x="34" y="78" width="8" height="8" rx="2"/><rect x="78" y="78" width="8" height="8" rx="2"/><rect x="40" y="59" width="7" height="7" rx="2"/><rect x="73" y="59" width="7" height="7" rx="2"/></g>' }; };
  S.telescope = function(){ return { vb:'0 0 120 100', inner: shadow(60, 95, 34) +
    C('path', { d:'M38 94 L44 34 L76 34 L82 94 Z' }, '#4FC1B6') + C('path', { d:'M36 36 L60 14 L84 36 Z' }, '#2A928A') +
    '<rect x="54" y="60" width="12" height="16" rx="6" fill="#FFF4DA"/>' +
    '<rect x="62" y="6" width="42" height="12" rx="6" fill="#F7C548" transform="rotate(-24 62 20)"/><circle cx="100" cy="-3" r="7" fill="#BFE4F7" transform="rotate(-24 62 20)"/>' +
    '<path d="M100 10 l3 -6 l3 6 l6 1 l-5 4 l1 6 l-5 -3 l-5 3 l1 -6 l-5 -4 Z" fill="#F7C548"/>' }; };
  S.lab = function(){ return { vb:'0 0 120 100', inner: shadow(60, 95, 50) +
    cardboard(12, 60, 96, 12, 3) + '<rect x="20" y="72" width="8" height="22" fill="#9C7140"/><rect x="92" y="72" width="8" height="22" fill="#9C7140"/>' +
    '<rect x="46" y="52" width="30" height="8" rx="3" fill="#8C6239"/><rect x="50" y="22" width="8" height="32" rx="3" fill="#8C6239"/>' +
    '<rect x="58" y="10" width="12" height="30" rx="4" fill="#5AB4E5" transform="rotate(16 64 25)"/><rect x="48" y="44" width="34" height="5" rx="2" fill="#C99B62"/>' +
    C('path', { d:'M88 58 L92 40 L100 40 L104 58 Z' }, '#A07CD6') + '<rect x="91" y="34" width="10" height="7" rx="2" fill="#E7D6F7"/>' +
    '<rect x="16" y="50" width="22" height="10" rx="2" fill="#BFE4F7" opacity=".9"/>' }; };
  S.scroll = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    '<rect x="22" y="26" width="76" height="54" fill="#FFF4DA"/><path d="M30 40 h56 M30 52 h44 M30 64 h52" stroke="#D8C3A0" stroke-width="4" stroke-linecap="round"/>' +
    C('rect', { x:14, y:18, width:92, height:12, rx:6 }, '#C98A4B') + C('rect', { x:14, y:76, width:92, height:12, rx:6 }, '#C98A4B') +
    '<circle cx="14" cy="24" r="6" fill="#E86A5C"/><circle cx="106" cy="24" r="6" fill="#E86A5C"/><circle cx="14" cy="82" r="6" fill="#E86A5C"/><circle cx="106" cy="82" r="6" fill="#E86A5C"/>' }; };
  S.notebook = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 44) +
    C('rect', { x:24, y:14, width:72, height:76, rx:6 }, '#6CC07A') + '<rect x="32" y="20" width="60" height="64" rx="3" fill="#FFFDF7"/>' +
    '<g fill="#4A3426">' + [24, 34, 44, 54, 64, 74].map(function(y){ return '<circle cx="28" cy="' + y + '" r="2.5"/>'; }).join('') + '</g>' +
    '<rect x="40" y="28" width="22" height="18" fill="#F7C548" transform="rotate(-5 51 37)"/><rect x="64" y="40" width="22" height="18" fill="#F28C8C" transform="rotate(6 75 49)"/><rect x="44" y="56" width="22" height="18" fill="#A9DDF2" transform="rotate(-3 55 65)"/>' }; };
  S.yarn = function(){ return { vb:'0 0 120 100', inner: shadow(60, 95, 40) +
    C('circle', { cx:44, cy:76, r:18 }, '#E86A5C') + C('circle', { cx:78, cy:76, r:18 }, '#5AB4E5') + C('circle', { cx:61, cy:46, r:18 }, '#F7C548') + C('circle', { cx:61, cy:18, r:13 }, '#A07CD6') +
    '<g stroke="#fff" stroke-width="2" fill="none" opacity=".6"><path d="M30 70 q14 -8 28 8"/><path d="M64 70 q14 -8 28 8"/><path d="M47 40 q14 -8 28 8"/><path d="M50 14 q10 -6 22 6"/></g>' +
    '<path d="M95 80 q14 6 10 16" stroke="#5AB4E5" stroke-width="2.5" fill="none"/>' }; };
  S.sewing = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    house('#F4D9C8', C('path', { d:'M16 56 L60 22 L104 56 Z' }, '#E86A5C'), 80) +
    C('rect', { x:76, y:6, width:22, height:30, rx:4 }, '#C98A4B') + '<rect x="78" y="12" width="18" height="18" fill="#A07CD6"/>' +
    '<path d="M24 30 L40 10" stroke="#9AA3AE" stroke-width="3" stroke-linecap="round"/><path d="M40 10 q14 6 4 20 q-10 14 10 22" stroke="#A07CD6" stroke-width="2" fill="none"/>' +
    '<path d="M32 66 h14 v10 h-14z M74 66 h14 v10 h-14z" fill="#BFE4F7"/>' }; };
  S.park = function(){ return { vb:'0 0 120 100', inner: shadow(60, 95, 44) +
    '<path d="M44 92 L60 48 L76 92" stroke="#9C7140" stroke-width="5" fill="none"/>' +
    '<circle cx="60" cy="46" r="34" fill="none" stroke="#F29A4A" stroke-width="5"/>' +
    '<g stroke="#F29A4A" stroke-width="2.5">' + [0, 45, 90, 135].map(function(a){ return '<line x1="60" y1="12" x2="60" y2="80" transform="rotate(' + a + ' 60 46)"/>'; }).join('') + '</g>' +
    [0, 60, 120, 180, 240, 300].map(function(a, i){ var r = a * Math.PI / 180, x = 60 + 34 * Math.cos(r), y = 46 + 34 * Math.sin(r); return C('rect', { x:x - 7, y:y - 4, width:14, height:12, rx:3 }, ['#E86A5C', '#F7C548', '#5AB4E5', '#6CC07A', '#A07CD6', '#4FC1B6'][i]); }).join('') +
    C('circle', { cx:60, cy:46, r:6 }, '#F7C548') }; };
  S.office = function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    house('#E7D6F7', C('path', { d:'M18 56 L60 20 L102 56 Z' }, '#7652AE'), 76) + '<rect x="58" y="2" width="3" height="22" fill="#6B4A2E"/><path d="M61 4 h18 l-5 6 l5 6 h-18z" fill="#F7C548"/>' }; };

  /* ---------- 細胞（1-3） ---------- */
  S.neuron = function(){ return { vb:'0 0 160 110', inner:
    '<g stroke="#E8A33A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M48 52 L18 22 M44 62 L10 64 M50 70 L26 98 M60 40 L58 10 M74 66 L150 74"/><path d="M28 32 l-12 2 M18 64 l-6 -10 M136 72 l10 -12 M138 74 l10 12"/></g>' +
    C('circle', { cx:58, cy:58, r:20 }, '#F7C548') + C('circle', { cx:58, cy:58, r:7 }, '#8A5BC4') }; };
  S.cheek = function(){ return { vb:'0 0 160 110', inner:
    C('path', { d:'M24 40 C40 14 102 12 132 30 C150 46 142 82 116 92 C84 104 38 98 22 78 C12 62 14 52 24 40Z' }, '#F6C7B7') + C('circle', { cx:78, cy:56, r:9 }, '#8A5BC4') }; };
  S.muscle = function(){ return { vb:'0 0 160 110', inner:
    C('path', { d:'M8 56 C30 38 130 38 152 56 C130 74 30 74 8 56Z' }, '#E86A5C') + '<g stroke="#fff" stroke-width="1.5" opacity=".45">' + [40, 56, 72, 88, 104, 120].map(function(x){ return '<line x1="' + x + '" y1="46" x2="' + x + '" y2="66"/>'; }).join('') + '</g>' + C('ellipse', { cx:80, cy:56, rx:9, ry:5 }, '#8A5BC4') }; };
  S.rbc = function(){ return { vb:'0 0 160 110', inner:
    C('ellipse', { cx:80, cy:56, rx:46, ry:40 }, '#D9534A') + '<ellipse cx="80" cy="56" rx="24" ry="20" fill="#B83A33" opacity=".6"/>' }; };
  S.guard = function(){ return { vb:'0 0 160 110', inner:
    C('path', { d:'M80 14 C46 14 36 50 44 70 C52 92 74 98 80 96 C74 80 70 50 80 14Z' }, '#6CC07A') +
    C('path', { d:'M80 14 C114 14 124 50 116 70 C108 92 86 98 80 96 C86 80 90 50 80 14Z' }, '#6CC07A') +
    '<path d="M80 20 C72 48 72 74 80 92 C88 74 88 48 80 20Z" fill="#FBF4E4"/>' +
    '<g fill="#3F9A55"><circle cx="56" cy="46" r="4"/><circle cx="60" cy="70" r="4"/><circle cx="104" cy="46" r="4"/><circle cx="100" cy="70" r="4"/></g>' +
    '<circle cx="54" cy="58" r="6" fill="#8A5BC4"/><circle cx="106" cy="58" r="6" fill="#8A5BC4"/>' }; };
  S.epi = function(){ var s = ''; for(var r = 0; r < 3; r++) for(var c = 0; c < 4; c++){ var x = 14 + c * 34 + (r % 2 ? 17 : 0) - 8, y = 16 + r * 28; s += '<rect x="' + x + '" y="' + y + '" width="32" height="26" rx="3" fill="#C9E7A8" stroke="#7FB36A" stroke-width="2.5"/><circle cx="' + (x + 10) + '" cy="' + (y + 13) + '" r="3.5" fill="#8A5BC4"/>'; }
    return { vb:'0 0 160 110', inner:'<g filter="url(#cl-tex)">' + s + '</g>' }; };
  S.ostrich = function(){ return { vb:'0 0 160 130', inner: shadow(80, 124, 44) + C('ellipse', { cx:80, cy:68, rx:46, ry:56 }, '#FBF1DD') + '<circle cx="62" cy="50" r="3" fill="#E8D6B0"/><circle cx="96" cy="80" r="3" fill="#E8D6B0"/>' }; };
  S.chickegg = function(){ return { vb:'0 0 160 130', inner: shadow(80, 124, 24) + C('ellipse', { cx:80, cy:96, rx:22, ry:28 }, '#E7B98A') }; };
  S.elodea = function(){ return { vb:'0 0 160 130', inner: shadow(80, 124, 8) + '<rect x="73" y="104" width="14" height="18" rx="2" fill="#9ED38E" stroke="#5DA04C" stroke-width="2"/><circle cx="77" cy="110" r="1.6" fill="#3F9A55"/><circle cx="83" cy="116" r="1.6" fill="#3F9A55"/>' }; };
  S.rbcdot = function(){ return { vb:'0 0 160 130', inner: '<circle cx="80" cy="118" r="3.2" fill="#D9534A"/><circle cx="80" cy="118" r="10" fill="none" stroke="#D9534A" stroke-dasharray="3 3"/>' }; };

  /* 胞器小圖示（工具盤用） */
  S.o_nucleus = function(){ return { vb:'0 0 60 50', inner: C('circle', { cx:30, cy:25, r:17 }, '#8A5BC4') + '<circle cx="34" cy="21" r="5" fill="#5E3A96"/>' }; };
  S.o_mito = function(){ return { vb:'0 0 60 50', inner: C('ellipse', { cx:30, cy:25, rx:24, ry:12 }, '#F29A4A') + '<path d="M12 25 q4 -8 8 0 q4 8 8 0 q4 -8 8 0 q4 8 8 0 q4 -8 6 0" stroke="#FFE2C0" stroke-width="2.5" fill="none"/>' }; };
  S.o_vacuole = function(){ return { vb:'0 0 60 50', inner: C('path', { d:'M10 25 C10 8 50 6 52 22 C54 40 14 44 10 25Z' }, '#A9DDF2') }; };
  S.o_chloro = function(){ return { vb:'0 0 60 50', inner: C('ellipse', { cx:30, cy:25, rx:22, ry:13 }, '#3F9A55') + '<g fill="#8FD39B"><rect x="16" y="20" width="6" height="10" rx="2"/><rect x="27" y="18" width="6" height="14" rx="2"/><rect x="38" y="20" width="6" height="10" rx="2"/></g>' }; };
  S.o_membrane = function(){ return { vb:'0 0 60 50', inner: '<ellipse cx="30" cy="25" rx="24" ry="18" fill="none" stroke="#F28C8C" stroke-width="5" stroke-dasharray="2 3"/>' }; };
  S.o_wall = function(){ return { vb:'0 0 60 50', inner: '<rect x="6" y="5" width="48" height="40" rx="6" fill="none" stroke="#5DA04C" stroke-width="7"/>' }; };
  S.o_cyto = function(){ return { vb:'0 0 60 50', inner: C('ellipse', { cx:30, cy:25, rx:24, ry:18 }, '#FFE9A8') + '<g fill="#E7C96E"><circle cx="20" cy="20" r="2"/><circle cx="38" cy="30" r="2"/><circle cx="34" cy="16" r="1.6"/></g>' }; };

  /* 生活情境：泥土裡休眠的非洲肺魚 */
  S.lungfish = function(){ return { vb:'0 0 240 120', inner:
    C('path', { d:'M6 70 C40 40 200 40 234 70 L234 120 L6 120 Z' }, '#9C7140') +
    '<g fill="#7E5A32"><circle cx="40" cy="96" r="4"/><circle cx="190" cy="100" r="5"/><circle cx="120" cy="110" r="3"/></g>' +
    C('ellipse', { cx:120, cy:92, rx:66, ry:16 }, '#C9A27A') +
    C('path', { d:'M60 92 C70 72 160 72 178 90 C186 98 176 106 168 102 C150 110 80 112 60 92Z' }, '#8C9A6B') +
    '<path d="M176 92 l22 -10 l-4 12 l6 10 z" fill="#7A8A5C"/><path d="M90 104 l-8 10 M118 106 l-4 12" stroke="#7A8A5C" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M72 88 q5 -3 10 0" stroke="#2B1D14" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<text x="198" y="54" font-size="20" font-weight="700" fill="#6B4A2E" font-family="Zen Maru Gothic, sans-serif">Zzz</text>' }; };

  /* ---------- 1-2 生命花園 ---------- */
  function chip(x, y, sc, curl){ // 黏土花栗鼠
    var t = 'translate(' + x + ' ' + y + ') scale(' + sc + ')';
    if(curl) return '<g transform="' + t + '">' + C('ellipse', { cx:0, cy:0, rx:34, ry:24 }, '#C98A4B') + '<path d="M-30 -4 q30 -16 60 0" stroke="#7E5A32" stroke-width="4" fill="none"/>' + C('circle', { cx:24, cy:-6, r:13 }, '#C98A4B') + '<path d="M18 -8 q4 3 8 0" stroke="#2B1D14" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';
    return '<g transform="' + t + '">' + C('path', { d:'M-30 10 C-58 -10 -50 -46 -26 -40 C-34 -20 -24 -4 -14 6Z' }, '#A86E38') +
      C('ellipse', { cx:0, cy:8, rx:22, ry:26 }, '#C98A4B') + '<ellipse cx="0" cy="14" rx="12" ry="16" fill="#F3D9B5"/>' +
      '<path d="M-6 -12 v26 M6 -12 v26" stroke="#7E5A32" stroke-width="2" opacity=".5"/>' +
      C('circle', { cx:0, cy:-22, r:17 }, '#C98A4B') + '<circle cx="-11" cy="-36" r="5" fill="#A86E38"/><circle cx="11" cy="-36" r="5" fill="#A86E38"/>' +
      eye(-6, -24, 2.6) + eye(6, -24, 2.6) + '<circle cx="0" cy="-16" r="2.4" fill="#5E3A1E"/></g>';
  }
  S.chip_eat = function(){ return { vb:'0 0 160 120', inner: shadow(80, 112, 40) + chip(80, 70, 1) + C('ellipse', { cx:104, cy:76, rx:10, ry:12 }, '#A0703E') + '<path d="M94 68 h20 v-6 h-20z" fill="#6B4A2E"/>' }; };
  S.chip_baby = function(){ return { vb:'0 0 160 120', inner: shadow(70, 112, 34) + chip(62, 70, 1) + chip(118, 92, .45) + '<path d="M120 54 l3 -6 l3 6" stroke="#E86A5C" stroke-width="2" fill="none"/><circle cx="123" cy="44" r="4" fill="#E86A5C"/>' }; };
  S.chip_grow = function(){ return { vb:'0 0 160 120', inner: shadow(98, 112, 32) + chip(36, 96, .38) + '<path d="M58 92 h20 m-6 -6 l6 6 l-6 6" stroke="#8A6E58" stroke-width="3" fill="none" stroke-linecap="round"/>' + chip(112, 70, .95) }; };
  S.chip_sleep = function(){ return { vb:'0 0 160 120', inner: shadow(80, 112, 44) + C('path', { d:'M30 110 C30 70 130 70 130 110Z' }, '#9C7140') + chip(80, 92, .9, true) +
    '<text x="112" y="52" font-size="18" font-weight="700" fill="#5AB4E5" font-family="Zen Maru Gothic, sans-serif">Zzz</text><path d="M28 30 l8 8 m0 -8 l-8 8 M32 26 v16 M24 34 h16" stroke="#8FD0F0" stroke-width="2.5"/>' }; };
  S.bat = function(){ return { vb:'0 0 160 110', inner: '<rect width="160" height="110" rx="14" fill="#3B3355"/><circle cx="130" cy="22" r="10" fill="#FFE9A8"/>' +
    C('path', { d:'M80 54 C60 30 30 30 12 46 C26 48 30 58 30 66 C40 58 52 62 58 70 C64 62 72 62 80 66 C88 62 96 62 102 70 C108 62 120 58 130 66 C130 58 134 48 148 46 C130 30 100 30 80 54Z' }, '#5E4A7A') +
    C('circle', { cx:80, cy:56, r:12 }, '#7A6496') + eye(75, 54, 2.4) + eye(85, 54, 2.4) +
    '<path d="M98 40 q8 -8 16 0 M104 32 q10 -10 22 0" stroke="#FFE9A8" stroke-width="2" fill="none" opacity=".8"/>' }; };
  S.angler = function(){ return { vb:'0 0 160 110', inner: '<rect width="160" height="110" rx="14" fill="#1E2A4A"/>' +
    C('path', { d:'M30 60 C40 30 110 28 118 58 C112 86 44 92 30 60Z' }, '#5A5E8A') + '<path d="M118 58 l26 -18 l-4 18 l4 18z" fill="#4A4E78"/>' +
    '<path d="M52 36 C56 14 74 12 76 22" stroke="#7A7EAA" stroke-width="3" fill="none"/><circle cx="76" cy="24" r="7" fill="#FFF3A0"/><circle cx="76" cy="24" r="14" fill="#FFF3A0" opacity=".25"/>' +
    eye(50, 52, 3) + '<path d="M34 64 l6 -4 l4 6 l5 -6 l4 6 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>' }; };
  S.cactus = function(){ return { vb:'0 0 160 110', inner: '<rect width="160" height="110" rx="14" fill="#F8DDA0"/><circle cx="128" cy="24" r="12" fill="#F29A4A"/><path d="M0 92 Q80 78 160 92 V110 H0Z" fill="#E7BE72"/>' +
    C('rect', { x:66, y:20, width:28, height:76, rx:14 }, '#5DB36B') + C('path', { d:'M66 60 h-14 a8 8 0 0 1 -8 -8 v-16 a6 6 0 0 1 12 0 v12 h10Z' }, '#5DB36B') + C('path', { d:'M94 52 h14 a8 8 0 0 0 8 -8 v-14 a6 6 0 0 0 -12 0 v10 h-10Z' }, '#5DB36B') +
    '<g stroke="#FFFDF7" stroke-width="1.6">' + [[72, 34], [86, 46], [74, 64], [88, 78], [50, 40], [110, 36]].map(function(p){ return '<path d="M' + p[0] + ' ' + p[1] + ' l-4 -3 M' + p[0] + ' ' + p[1] + ' l4 -3 M' + p[0] + ' ' + p[1] + ' v-5"/>'; }).join('') + '</g>' }; };
  S.mangrove = function(){ return { vb:'0 0 160 110', inner: '<rect width="160" height="110" rx="14" fill="#CFEFF8"/><path d="M0 70 Q80 60 160 70 V110 H0Z" fill="#8FC9DF"/><path d="M0 92 Q80 84 160 92 V110 H0Z" fill="#9C7140"/>' +
    '<g stroke="#7E5A32" stroke-width="4" fill="none"><path d="M50 30 v40 M50 70 q-10 10 -16 22 M50 70 q10 10 14 22 M50 60 q-16 10 -24 32"/></g>' + C('ellipse', { cx:50, cy:26, rx:30, ry:16 }, '#4FA35F') +
    '<path d="M64 36 L68 64" stroke="#3F9A55" stroke-width="5" stroke-linecap="round"/><path d="M112 66 L114 96" stroke="#3F9A55" stroke-width="5" stroke-linecap="round"/><path d="M106 70 q-6 -2 -10 2" stroke="#fff" stroke-width="2" fill="none"/>' }; };
  S.cork = function(){ var g = ''; for(var r = 0; r < 4; r++) for(var c = 0; c < 6; c++){ g += '<rect x="' + (14 + c * 22 + (r % 2) * 6) + '" y="' + (12 + r * 22) + '" width="20" height="20" rx="3" fill="#F3E0BE" stroke="#9C7140" stroke-width="2.5"/>'; }
    return { vb:'0 0 160 110', inner:'<rect width="160" height="110" rx="14" fill="#FBF4E4"/><g filter="url(#cl-tex)">' + g + '</g>' }; };
  S.apple = function(){ return { vb:'0 0 160 140', inner: shadow(80, 134, 50) + '<path d="M80 30 C120 10 156 50 146 90 C138 122 108 134 80 124 C52 134 22 122 14 90 C4 50 40 10 80 30Z" fill="#D9534A"/>' +
    '<path d="M80 36 C116 18 148 54 139 90 C132 118 106 128 80 118 C54 128 28 118 21 90 C12 54 44 18 80 36Z" fill="#FFF1D6"/>' +
    '<path d="M80 30 q4 -18 14 -24" stroke="#7E5A32" stroke-width="4" fill="none"/><path d="M94 12 q16 -6 24 4 q-14 8 -24 -4z" fill="#6CC07A"/>' +
    '<ellipse cx="80" cy="80" rx="10" ry="16" fill="#E7C98E"/><circle cx="76" cy="76" r="2.5" fill="#6B4A2E"/><circle cx="84" cy="84" r="2.5" fill="#6B4A2E"/>' }; };

  /* 徽章（黏土徽章） */
  S.badge = function(o){ o = o || {}; var c = o.color || '#6CC07A';
    return { vb:'0 0 80 80', inner: shadow(40, 76, 24) + C('circle', { cx:40, cy:38, r:32 }, c) + '<circle cx="40" cy="38" r="24" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 4" opacity=".85"/>' +
      '<text x="40" y="46" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="Zen Maru Gothic, sans-serif">' + (o.text || '★') + '</text>' }; };

  /* 小鎮地圖底圖（毛氈草地＋縫線小路＋黏土樹） */
  function townMap(){
    ensureDefs();
    var trees = [[60, 150], [120, 640], [420, 700], [700, 700], [1150, 150], [1160, 470], [1010, 690], [480, 130], [270, 470]].map(function(t, i){ return tree(t[0], t[1], i % 3 ? .9 : 1.15, ['#5DB36B', '#4FA35F', '#7CC46B'][i % 3]); }).join('');
    return '<svg class="map" viewBox="0 0 1200 720" aria-hidden="true">' +
      '<rect width="1200" height="720" fill="#BFE3A6" filter="url(#cl-tex)"/>' +
      '<path d="M0 0 H1200 V70 C900 110 300 30 0 90Z" fill="#CFEFF8"/>' +
      C('ellipse', { cx:180, cy:40, rx:60, ry:22 }, '#fff') + C('ellipse', { cx:220, cy:30, rx:40, ry:20 }, '#fff') + C('ellipse', { cx:930, cy:46, rx:70, ry:22 }, '#fff') + C('ellipse', { cx:980, cy:34, rx:40, ry:18 }, '#fff') +
      '<path d="M120 380 C260 300 360 420 520 360 S800 260 960 340 S1120 420 1180 380" stroke="#E9D6B4" stroke-width="40" fill="none" stroke-linecap="round"/>' +
      '<path d="M120 380 C260 300 360 420 520 360 S800 260 960 340 S1120 420 1180 380" stroke="#C9AE84" stroke-width="2.5" stroke-dasharray="10 9" fill="none"/>' +
      '<path d="M600 330 C600 450 520 520 420 600 M760 300 C820 420 900 470 1000 560 M420 360 C380 250 300 220 220 200" stroke="#E9D6B4" stroke-width="28" fill="none" stroke-linecap="round"/>' +
      '<path d="M0 560 C150 520 220 600 360 590 C430 584 470 620 520 720 H0Z" fill="#9BD2EA"/>' +
      '<path d="M40 600 q30 -10 60 0 M160 620 q30 -10 60 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>' +
      trees + '</svg>';
  }

  ensureDefs && document.addEventListener('DOMContentLoaded', ensureDefs);
  window.CLAY = {
    svg: function(name, w, o){ var s = S[name] ? S[name](o) : null; if(!s) return ''; o = o || {}; return wrap(s.vb, w, s.inner, o.cls || '', o.label); },
    has: function(name){ return !!S[name]; },
    townMap: townMap,
    ensureDefs: ensureDefs,
    add: function(name, fn){ S[name] = fn; },
    h: { C:C, eye:eye, shadow:shadow, tape:tape, cardboard:cardboard, tree:tree }
  };
})();
