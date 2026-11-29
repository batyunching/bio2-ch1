/* =========================================================
   下冊 第1章 手工育苗村｜新增的黏土剪紙素材（全部原創，用 SVG 程式繪製）
   需要先載入 js/clay.js（共用濾鏡、小泡泡、波吉博士、徽章與功能地點）
   ========================================================= */
(function(){
  'use strict';
  var H = CLAY.h, C = H.C, shadow = H.shadow, tape = H.tape, cardboard = H.cardboard, tree = H.tree, eye = H.eye;

  /* ---------- 四個單元地點 ---------- */
  /* 1-1 剪紙分身工坊：奶油黃紙板屋＋屋頂上的大剪刀 */
  CLAY.add('workshop', function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    C('rect', { x:22, y:46, width:76, height:44, rx:6 }, '#F7C548') +
    '<path d="M16 50 L60 20 L104 50Z" fill="#E86A5C"/><path d="M16 50 L60 20 L60 50Z" fill="#D9534A" opacity=".5"/>' +
    '<rect x="52" y="64" width="16" height="26" rx="8" fill="#6B4A2E"/>' +
    '<rect x="30" y="58" width="14" height="12" rx="3" fill="#FFFDF7"/><rect x="76" y="58" width="14" height="12" rx="3" fill="#FFFDF7"/>' +
    /* 剪刀 */
    '<g transform="rotate(-24 82 18)"><path d="M70 18 L98 12" stroke="#B9C3CC" stroke-width="5" stroke-linecap="round"/><path d="M70 18 L98 24" stroke="#9AA6B1" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="64" cy="13" r="6" fill="none" stroke="#5AB4E5" stroke-width="4"/><circle cx="64" cy="24" r="6" fill="none" stroke="#5AB4E5" stroke-width="4"/></g>' +
    /* 剪紙小人分身 */
    '<g fill="#fff" opacity=".9"><circle cx="37" cy="80" r="3"/><rect x="34" y="83" width="6" height="7" rx="2"/><circle cx="83" cy="80" r="3"/><rect x="80" y="83" width="6" height="7" rx="2"/></g>' +
    tape(40, 42, 20, -8) }; });

  /* 1-2 多肉盆栽溫室：拱形溫室＋多肉 */
  CLAY.add('greenhouse', function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 48) +
    '<path d="M14 90 V54 C14 22 106 22 106 54 V90Z" fill="#DFF3F8" stroke="#8FC9DF" stroke-width="4"/>' +
    '<path d="M60 24 V90 M30 32 V90 M90 32 V90 M14 58 H106" stroke="#8FC9DF" stroke-width="2.5" opacity=".8"/>' +
    '<path d="M24 40 q8 -10 18 -12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>' +
    C('rect', { x:26, y:74, width:24, height:16, rx:3 }, '#C97B4A') + C('rect', { x:70, y:74, width:24, height:16, rx:3 }, '#C97B4A') +
    C('ellipse', { cx:38, cy:70, rx:6, ry:9 }, '#6CC07A') + C('ellipse', { cx:31, cy:72, rx:5, ry:7 }, '#5DB36B') + C('ellipse', { cx:45, cy:72, rx:5, ry:7 }, '#5DB36B') +
    C('circle', { cx:82, cy:66, r:9 }, '#8FD39B') + '<path d="M82 58 v16 M74 66 h16" stroke="#3F9A55" stroke-width="2"/>' + C('circle', { cx:82, cy:57, r:3 }, '#F28CA8') +
    tape(50, 20, 20, 6) }; });

  /* 1-3 毛氈育嬰屋：水藍毛氈屋＋鳥巢裡的蛋 */
  CLAY.add('nursery', function(){ return { vb:'0 0 120 100', inner: shadow(60, 94, 46) +
    C('rect', { x:20, y:44, width:80, height:46, rx:10 }, '#5AB4E5') +
    '<rect x="26" y="50" width="68" height="34" rx="7" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/>' +
    '<path d="M12 50 Q60 6 108 50Z" fill="#F28CA8"/><path d="M24 44 Q60 14 96 44" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" fill="none" opacity=".8"/>' +
    '<rect x="52" y="64" width="16" height="26" rx="8" fill="#6B4A2E"/>' +
    /* 鳥巢與蛋 */
    C('ellipse', { cx:86, cy:30, rx:16, ry:7 }, '#A0703E') + C('ellipse', { cx:80, cy:24, rx:5, ry:7 }, '#FBF1DD') + C('ellipse', { cx:91, cy:23, rx:5, ry:7 }, '#CFEFF8') +
    '<path d="M72 30 q14 6 28 0" stroke="#7A5530" stroke-width="2" fill="none"/>' +
    C('circle', { cx:36, cy:64, r:7 }, '#FFE9A8') + '<path d="M33 64 q3 3 6 0" stroke="#4A3426" stroke-width="1.5" fill="none"/>' }; });

  /* 1-3 花花果園：剪紙大花＋果樹 */
  CLAY.add('orchard', function(){
    var petals = '';
    for(var i = 0; i < 6; i++){ petals += '<ellipse cx="40" cy="44" rx="7" ry="13" fill="' + (i % 2 ? '#F29A4A' : '#F7C548') + '" transform="rotate(' + (i * 60) + ' 40 58)"/>'; }
    return { vb:'0 0 120 100', inner: shadow(60, 94, 48) +
      '<path d="M40 60 V90" stroke="#3F9A55" stroke-width="5" stroke-linecap="round"/>' + C('ellipse', { cx:30, cy:80, rx:10, ry:5 }, '#5DB36B') +
      '<g filter="url(#cl-tex)">' + petals + '</g>' + C('circle', { cx:40, cy:58, r:8 }, '#E86A5C') +
      '<rect x="80" y="54" width="8" height="36" rx="3" fill="#A0703E"/>' + C('circle', { cx:84, cy:44, r:22 }, '#5DB36B') +
      C('circle', { cx:76, cy:42, r:5 }, '#F29A4A') + C('circle', { cx:92, cy:38, r:5 }, '#F29A4A') + C('circle', { cx:86, cy:54, r:5 }, '#F29A4A') +
      tape(70, 18, 20, -10) };
  });

  /* ---------- 劇場道具 ---------- */
  /* 落地生根：葉緣長出小芽（無性生殖） */
  CLAY.add('kalanchoe', function(){
    var buds = '';
    [[38, 46], [56, 34], [80, 30], [104, 34], [122, 46]].forEach(function(p){
      buds += '<path d="M' + p[0] + ' ' + p[1] + ' v-8" stroke="#3F9A55" stroke-width="2"/>' + C('ellipse', { cx:p[0] - 4, cy:p[1] - 10, rx:4, ry:2.6 }, '#8FD39B') + C('ellipse', { cx:p[0] + 4, cy:p[1] - 10, rx:4, ry:2.6 }, '#8FD39B');
    });
    return { vb:'0 0 160 110', inner: shadow(80, 104, 56) +
      C('path', { d:'M30 70 C30 30 130 20 130 56 C130 84 70 96 30 70Z' }, '#5DB36B') +
      '<path d="M34 68 C70 60 100 50 128 56" stroke="#3F9A55" stroke-width="3" fill="none"/>' + buds +
      '<path d="M30 70 L18 96" stroke="#3F9A55" stroke-width="5" stroke-linecap="round"/>' };
  });
  /* 小雞破殼（有性生殖） */
  CLAY.add('hatch', function(){ return { vb:'0 0 160 110', inner: shadow(80, 104, 40) +
    C('path', { d:'M48 72 C48 104 112 104 112 72 L102 64 L92 74 L80 62 L68 74 L58 64Z' }, '#FBF1DD') +
    C('circle', { cx:80, cy:50, r:24 }, '#F7C548') + eye(72, 46, 3.5) + eye(88, 46, 3.5) +
    '<path d="M76 54 L80 60 L84 54Z" fill="#F29A4A"/>' +
    C('path', { d:'M58 30 C60 14 84 8 98 22 L92 26 L86 20 L78 28 L70 20Z' }, '#FBF1DD') }; });
  /* 剪刀（工坊用） */
  CLAY.add('scissors', function(){ return { vb:'0 0 80 60', inner:
    '<path d="M30 30 L76 14" stroke="#B9C3CC" stroke-width="6" stroke-linecap="round"/><path d="M30 30 L76 46" stroke="#9AA6B1" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="18" cy="20" r="10" fill="none" stroke="#E86A5C" stroke-width="6"/><circle cx="18" cy="40" r="10" fill="none" stroke="#E86A5C" stroke-width="6"/><circle cx="31" cy="30" r="3" fill="#4A3426"/>' }; });

  /* ---------- 育苗村地圖底圖：毛氈花田＋縫線小路＋苗圃 ---------- */
  function villageMap(){
    CLAY.ensureDefs();
    var trees = [[60, 160], [1140, 170], [1160, 470], [1100, 470], [430, 140], [250, 470], [700, 700]].map(function(t, i){ return tree(t[0], t[1], i % 3 ? .9 : 1.15, ['#5DB36B', '#4FA35F', '#7CC46B'][i % 3]); }).join('');
    var flowers = '';
    [[150, 250], [330, 560], [560, 470], [820, 470], [960, 230], [1080, 600], [650, 130], [880, 120], [180, 690], [470, 650]].forEach(function(f, i){
      var c = ['#F28CA8', '#F7C548', '#FFFDF7', '#F29A4A'][i % 4];
      flowers += '<g transform="translate(' + f[0] + ' ' + f[1] + ')"><circle cx="-7" r="6" fill="' + c + '"/><circle cx="7" r="6" fill="' + c + '"/><circle cy="-7" r="6" fill="' + c + '"/><circle cy="7" r="6" fill="' + c + '"/><circle r="5" fill="#E8A33A"/></g>';
    });
    var rows = '';
    for(var r = 0; r < 4; r++) rows += '<path d="M' + (860 + r * 4) + ' ' + (610 + r * 24) + ' h150" stroke="#9C7140" stroke-width="10" stroke-linecap="round" opacity=".55"/>' +
      [0, 1, 2, 3, 4].map(function(k){ return '<path d="M' + (876 + k * 30 + r * 4) + ' ' + (606 + r * 24) + ' q-5 -9 0 -14 q5 5 0 14" fill="#6CC07A"/>'; }).join('');
    return '<svg class="map" viewBox="0 0 1200 720" aria-hidden="true">' +
      '<rect width="1200" height="720" fill="#C8E8AE" filter="url(#cl-tex)"/>' +
      '<path d="M0 0 H1200 V70 C900 110 300 30 0 90Z" fill="#FCE3EA"/>' +
      C('ellipse', { cx:180, cy:40, rx:60, ry:22 }, '#fff') + C('ellipse', { cx:220, cy:30, rx:40, ry:20 }, '#fff') + C('ellipse', { cx:930, cy:46, rx:70, ry:22 }, '#fff') + C('ellipse', { cx:980, cy:34, rx:40, ry:18 }, '#fff') +
      '<path d="M120 380 C260 300 360 420 520 360 S800 260 960 340 S1120 420 1180 380" stroke="#F3E6CF" stroke-width="40" fill="none" stroke-linecap="round"/>' +
      '<path d="M120 380 C260 300 360 420 520 360 S800 260 960 340 S1120 420 1180 380" stroke="#D2B58A" stroke-width="2.5" stroke-dasharray="10 9" fill="none"/>' +
      '<path d="M600 330 C600 450 520 520 420 600 M760 300 C820 420 900 470 1000 560 M420 360 C380 250 300 220 220 200" stroke="#F3E6CF" stroke-width="28" fill="none" stroke-linecap="round"/>' +
      '<path d="M0 560 C150 520 220 600 360 590 C430 584 470 620 520 720 H0Z" fill="#9BD2EA"/>' +
      '<path d="M40 600 q30 -10 60 0 M160 620 q30 -10 60 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>' +
      rows + flowers + trees + '</svg>';
  }
  CLAY.villageMap = villageMap;
})();
