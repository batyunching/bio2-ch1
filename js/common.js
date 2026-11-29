/* =========================================================
   下冊 第1章 新生命的誕生｜手工育苗村 — 共用程式（B1）
   每個頁面：<body data-page="home" data-root="./">（games/ 內的頁面 data-root="../"）
   帳號與雲端同步由總入口的 account.js 負責（data-chapter="b2ch1" data-prefix="b2ch1."）
   ========================================================= */
(function(){
  'use strict';
  var PORTAL_URL = 'https://batyunching.github.io/bio/';

  /* ★ 首頁的學生使用教學影片：影片做好後，把 YouTube 影片 ID 填在這裡（例如 'C9_CNaRMflA'）。空白時首頁會顯示「影片準備中」。 */
  var VIDEO_ID = '';

  /* ---------- 地點與任務（22 個）：南一版 下冊 第1章 新生命的誕生 ---------- */
  var UNITS = {
    '1-1': { n:1, name:'細胞的分裂',         place:'剪紙分身工坊', page:'unit1-1.html',  icon:'workshop',   pages:'p.10–14', badge:'剪刀徽章' },
    '1-2': { n:2, name:'無性生殖',           place:'多肉盆栽溫室', page:'unit1-2.html',  icon:'greenhouse', pages:'p.15–19', badge:'盆栽徽章' },
    '1-3a':{ n:3, name:'有性生殖：動物與人類', place:'毛氈育嬰屋',   page:'unit1-3a.html', icon:'nursery',    pages:'p.20–31', badge:'小蛋徽章' },
    '1-3b':{ n:4, name:'有性生殖：開花植物',   place:'花花果園',     page:'unit1-3b.html', icon:'orchard',    pages:'p.20–31', badge:'花果徽章' }
  };
  var CONCEPTS = [
    { id:'1-1-c1', unit:'1-1', t:'生物為什麼要生殖' },
    { id:'1-1-c2', unit:'1-1', t:'細胞核裡的染色體' },
    { id:'1-1-c3', unit:'1-1', t:'細胞分裂的過程' },
    { id:'1-1-c4', unit:'1-1', t:'細胞分裂的意義' },
    { id:'1-1-c5', unit:'1-1', t:'減數分裂與生殖細胞' },
    { id:'1-1-c6', unit:'1-1', t:'兩種分裂大比較' },
    { id:'1-2-c1', unit:'1-2', t:'無性生殖的特點' },
    { id:'1-2-c2', unit:'1-2', t:'分裂、出芽、斷裂生殖' },
    { id:'1-2-c3', unit:'1-2', t:'孢子繁殖' },
    { id:'1-2-c4', unit:'1-2', t:'營養器官繁殖' },
    { id:'1-2-c5', unit:'1-2', t:'人為營養繁殖與組織培養' },
    { id:'1-2-c6', unit:'1-2', t:'無性生殖的優缺點' },
    { id:'1-3a-c1', unit:'1-3a', t:'配子與受精' },
    { id:'1-3a-c2', unit:'1-3a', t:'體內受精與體外受精' },
    { id:'1-3a-c3', unit:'1-3a', t:'卵生、胎生與卵胎生' },
    { id:'1-3a-c4', unit:'1-3a', t:'育幼行為與存活率' },
    { id:'1-3a-c5', unit:'1-3a', t:'人類的生殖' },
    { id:'1-3b-c1', unit:'1-3b', t:'花的構造' },
    { id:'1-3b-c2', unit:'1-3b', t:'授粉' },
    { id:'1-3b-c3', unit:'1-3b', t:'受精與花粉管' },
    { id:'1-3b-c4', unit:'1-3b', t:'果實與種子的形成' },
    { id:'1-3b-c5', unit:'1-3b', t:'種子的傳播與萌發' }
  ];
  var CARDS = {};
  CONCEPTS.forEach(function(c){ (CARDS[c.unit] = CARDS[c.unit] || []).push(c.id); });
  function unitOf(id){ return id.split('-c')[0]; }

  /* ---------- localStorage（b2ch1. 開頭的資料會由 account.js 同步到雲端） ---------- */
  var PREFIX = 'b2ch1.';
  var store = {
    get: function(key, fallback){
      try{ var v = localStorage.getItem(PREFIX + key); return v === null ? fallback : JSON.parse(v); }
      catch(e){ return fallback; }
    },
    set: function(key, val){ try{ localStorage.setItem(PREFIX + key, JSON.stringify(val)); return true; }catch(e){ return false; } },
    remove: function(key){ try{ localStorage.removeItem(PREFIX + key); }catch(e){} }
  };

  /* ---------- 學習進度 ---------- */
  var progress = {
    done: function(){ return store.get('understood', []); },
    mark: function(id, on){
      var list = progress.done().filter(function(x){ return x !== id; });
      if(on !== false) list.push(id);
      store.set('understood', list);
    },
    isDone: function(id){ return progress.done().indexOf(id) >= 0; },
    unit: function(u){
      var all = CARDS[u] || [], d = progress.done();
      var n = all.filter(function(id){ return d.indexOf(id) >= 0; }).length;
      return { done:n, total:all.length };
    },
    total: function(){ var t = 0, n = 0; Object.keys(CARDS).forEach(function(u){ var p = progress.unit(u); t += p.total; n += p.done; }); return { done:n, total:t }; }
  };

  /* ---------- 黏土點數與手作等級 ---------- */
  function levelOf(p){ return Math.min(99, Math.floor((1 + Math.sqrt(1 + 8 * p / 30)) / 2)); }
  var maker = {
    pts: function(){ return store.get('clay', 0); },
    lv: function(){ return levelOf(maker.pts()); },
    add: function(n, why){
      var before = maker.lv(), v = maker.pts() + (n || 0);
      store.set('clay', v); paintLv();
      if(why) toast('黏土 +' + n + '　' + why);
      if(levelOf(v) > before){ sound.play('lv'); setTimeout(function(){ toast('手作等級提升！ LV ' + levelOf(v)); }, 1500); }
      return v;
    }
  };
  function paintLv(){ var el = document.getElementById('lvVal'); if(el) el.textContent = maker.lv(); }
  function rewardOnce(key, n, why){
    var got = store.get('rewards', []);
    if(got.indexOf(key) >= 0) return false;
    got.push(key); store.set('rewards', got); maker.add(n, why); return true;
  }

  /* ---------- 徽章 ---------- */
  var badges = {
    list: function(){ return store.get('badges', []); },
    has: function(id){ return badges.list().indexOf(id) >= 0; },
    add: function(id, name){
      var l = badges.list(); if(l.indexOf(id) >= 0) return false;
      l.push(id); store.set('badges', l); sound.play('win');
      setTimeout(function(){ toast('★ 獲得徽章：' + name); }, 900);
      return true;
    }
  };
  var BADGE_LIST = [
    { id:'unit-1-1',  name:'剪刀徽章', how:'1-1 收工挑戰通過', color:'#F7C548', text:'1' },
    { id:'unit-1-2',  name:'盆栽徽章', how:'1-2 收工挑戰通過', color:'#6CC07A', text:'2' },
    { id:'unit-1-3a', name:'小蛋徽章', how:'1-3 育嬰屋收工挑戰通過', color:'#5AB4E5', text:'蛋' },
    { id:'unit-1-3b', name:'花果徽章', how:'1-3 果園收工挑戰通過', color:'#F29A4A', text:'花' },
    { id:'lab',       name:'觀察達人', how:'自然觀察工作台三個實驗完成', color:'#8C6239', text:'察' },
    { id:'history',   name:'卷軸學者', how:'讀完生命旅程卷軸', color:'#C98A4B', text:'卷' },
    { id:'mender',    name:'修補達人', how:'在修補小舖縫好第一個迷思', color:'#7652AE', text:'補' },
    { id:'g-split',   name:'分身大師', how:'剪紙分身術拿到 100 分以上', color:'#E8A33A', text:'分' },
    { id:'g-belt',    name:'園藝大師', how:'溫室繁殖輸送帶拿到 100 分以上', color:'#3F9A55', text:'園' },
    { id:'g-board',   name:'生命旅人', how:'生命旅程桌遊帶棋子走到終點', color:'#2F86B8', text:'旅' },
    { id:'g-pollen',  name:'果園主人', how:'授粉快遞讓 5 顆種子發芽', color:'#C56F22', text:'果' },
    { id:'bingo',     name:'賓果高手', how:'在新生命賓果連成一條線', color:'#D9668A', text:'賓' }
  ];

  /* ---------- 作答紀錄 ---------- */
  function record(conceptId, correct, myth, qid, src){
    var m = store.get('mastery', {});
    var r = m[conceptId] || { n:0, ok:0 };
    r.n++; if(correct) r.ok++;
    m[conceptId] = r; store.set('mastery', m);
    var a = store.get('answers', []);
    a.push({ q: qid || '', c: conceptId, ok: correct ? 1 : 0, m: (!correct && myth) ? myth : '', s: src || '', t: Date.now() });
    if(a.length > 600) a = a.slice(a.length - 600);
    store.set('answers', a);
  }
  var wrongBook = {
    list: function(){ return store.get('wrongbook', []); },
    add: function(id){ var l = wrongBook.list(); if(l.indexOf(id) < 0){ l.push(id); store.set('wrongbook', l); } },
    remove: function(id){ store.set('wrongbook', wrongBook.list().filter(function(x){ return x !== id; })); }
  };

  /* ---------- 手作音效（瀏覽器即時合成，預設關閉）：黏土「啵」、紙張「刷」 ---------- */
  var actx = null;
  var sound = {
    on: function(){ return store.get('sound', false); },
    play: function(kind){
      if(!sound.on()) return;
      try{
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        var t = actx.currentTime;
        if(kind === 'paper'){
          var len = .18, buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = buf.getChannelData(0);
          for(var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) * .4;
          var src = actx.createBufferSource(), f = actx.createBiquadFilter(), g0 = actx.createGain();
          f.type = 'highpass'; f.frequency.value = 1800; g0.gain.value = .25;
          src.buffer = buf; src.connect(f); f.connect(g0); g0.connect(actx.destination); src.start(t); return;
        }
        var seq = { sel:[[520, .06]], ok:[[523, .08],[784, .14]], ng:[[260, .1],[196, .18]], lv:[[523, .08],[659, .08],[784, .08],[1047, .22]], win:[[659, .1],[784, .1],[1047, .28]], pop:[[340, .07]] }[kind] || [[440, .05]];
        seq.forEach(function(n){
          var o = actx.createOscillator(), g = actx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(n[0] * 1.6, t); o.frequency.exponentialRampToValueAtTime(n[0], t + .04);
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + n[1]);
          o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + n[1] + .03); t += n[1];
        });
      }catch(e){}
    }
  };

  /* ---------- 對話泡泡（吉祥物說話） ----------
     B1.talk(el, [ {who:'小泡泡', t:'……', face:'pao', mood:'wow'}, … ], onDone) */
  var FACES = { '小泡泡':'pao', '波吉博士':'pogi' };
  function talk(el, script, onDone){
    el.classList.add('talk');
    el.innerHTML = '<div class="face"></div><div class="bubble" tabindex="0" role="button" aria-live="polite"><span class="who"></span><span class="say"></span><div class="choice"></div><span class="next" aria-hidden="true">▼ 點一下</span></div>';
    var face = el.querySelector('.face'), bub = el.querySelector('.bubble'), who = el.querySelector('.who'), say = el.querySelector('.say'), ch = el.querySelector('.choice'), nx = el.querySelector('.next');
    var queue = script.slice(), cur = null, ended = false, lastFace = '';
    function step(){
      if(!queue.length){ nx.style.visibility = 'hidden'; bub.style.cursor = 'default'; if(!ended){ ended = true; if(onDone) onDone(); } return; }
      cur = queue.shift();
      if(cur.run) cur.run();
      var f = cur.face || FACES[cur.who] || '', key = f + (cur.mood || '');
      if(key !== lastFace){ face.innerHTML = f && window.CLAY ? CLAY.svg(f, 64, { cls:'blink hop', mood:cur.mood }) : ''; lastFace = key; }
      who.textContent = cur.who || '';
      say.innerHTML = cur.t; sound.play('paper');
      ch.innerHTML = '';
      nx.style.visibility = (cur.choice || !queue.length) ? 'hidden' : '';
      if(!queue.length && !cur.choice){ bub.style.cursor = 'default'; if(!ended){ ended = true; if(onDone) onDone(); } }
      if(cur.choice){
        ch.innerHTML = '<ul class="menu">' + cur.choice.map(function(c, i){ return '<li><button type="button" class="btn small" data-i="' + i + '">' + c.t + '</button></li>'; }).join('') + '</ul>';
        ch.querySelectorAll('button').forEach(function(b){
          b.addEventListener('click', function(e){
            e.stopPropagation(); sound.play('sel');
            var c = cur.choice[Number(b.getAttribute('data-i'))]; ch.innerHTML = ''; cur = null;
            if(c.go) c.go();
            queue = (c.say || []).concat(queue); step();
          });
        });
      }
    }
    function advance(){ if(ended || (cur && cur.choice)) return; step(); }
    bub.addEventListener('click', function(e){ if(e.target.closest('button, a')) return; advance(); });
    bub.addEventListener('keydown', function(e){ if((e.key === 'Enter' || e.key === ' ') && e.target === bub){ e.preventDefault(); advance(); } });
    step();
  }

  /* ---------- 導覽列 ---------- */
  var NAV = [
    { page:'home',     href:'index.html',       label:'育苗村' },
    { page:'1-1',      href:'unit1-1.html',     label:'1-1 剪紙分身工坊' },
    { page:'1-2',      href:'unit1-2.html',     label:'1-2 多肉盆栽溫室' },
    { page:'1-3a',     href:'unit1-3a.html',    label:'1-3 毛氈育嬰屋' },
    { page:'1-3b',     href:'unit1-3b.html',    label:'1-3 花花果園' },
    { page:'lab',      href:'lab.html',         label:'自然觀察工作台' },
    { page:'explore',  href:'explore.html',     label:'生命旅程卷軸' },
    { page:'mindmap',  href:'mindmap.html',     label:'剪貼筆記本' },
    { page:'quiz',     href:'quiz.html',        label:'挑戰塔' },
    { page:'analysis', href:'analysis.html',    label:'修補小舖' },
    { page:'games',    href:'games/index.html', label:'遊樂園' }
  ];
  /* ★ 已開放的頁面（每完成一頁就加進來；沒開放的頁面在選單與地圖上會顯示「製作中」） */
  var READY = ['index.html', 'unit1-1.html', 'unit1-2.html', 'unit1-3a.html', 'unit1-3b.html', 'lab.html', 'explore.html', 'mindmap.html', 'quiz.html', 'analysis.html', 'games/index.html'];
  function isReady(href){ return READY.indexOf(href) >= 0; }
  function buildNav(){
    var body = document.body, root = body.getAttribute('data-root') || './', current = body.getAttribute('data-page') || '';
    var nav = document.createElement('nav'); nav.className = 'topnav'; nav.setAttribute('aria-label', '主選單');
    nav.innerHTML =
      '<a class="brand" href="' + root + 'index.html">' + (window.CLAY ? CLAY.svg('pao', 40, { cls:'blink' }) : '') + '<span><small>SEEDLING VILLAGE</small>第1章 新生命的誕生</span></a>' +
      '<button class="icon-btn hamburger" aria-label="開啟選單" aria-expanded="false">☰ 選單</button>' +
      '<div class="links">' + NAV.map(function(n){ return isReady(n.href) ? '<a href="' + root + n.href + '"' + (n.page === current ? ' class="active" aria-current="page"' : '') + '>' + n.label + '</a>' : '<span class="soon" title="製作中">' + n.label + '</span>'; }).join('') + '</div>' +
      '<div class="tools">' +
        '<span class="icon-btn" style="display:inline-flex;align-items:center;cursor:default" title="手作等級（完成任務可得黏土）">LV <b id="lvVal" style="margin-left:4px">' + maker.lv() + '</b></span>' +
        '<button class="icon-btn" id="btnSound" title="音效（預設關閉）" aria-pressed="false">♪ 音效</button>' +
        '<button class="icon-btn" id="btnSize" title="字級：標準／大／特大">字級 <span id="sizeVal"></span></button>' +
        '<button class="icon-btn" id="btnMotion" title="關閉動畫" aria-pressed="false">停止動畫</button>' +
        '<button class="icon-btn" id="btnProjector" title="投影模式（去掉紋理、字放大）" aria-pressed="false">☀ 投影</button>' +
      '</div>';
    body.insertBefore(nav, body.firstChild);
    var ham = nav.querySelector('.hamburger');
    ham.addEventListener('click', function(){ var o = nav.classList.toggle('open'); ham.setAttribute('aria-expanded', o); ham.textContent = o ? '✕ 關閉' : '☰ 選單'; });
    function bindToggle(id, key, cls, msgOn, msgOff){
      var b = nav.querySelector('#' + id);
      function sync(){ b.setAttribute('aria-pressed', !!store.get(key, false)); }
      b.addEventListener('click', function(){
        var on = !store.get(key, false); store.set(key, on);
        if(cls) document.documentElement.classList.toggle(cls, on);
        sync(); sound.play('sel'); toast(on ? msgOn : msgOff);
      });
      sync();
    }
    bindToggle('btnSound', 'sound', null, '♪ 音效開啟', '音效關閉');
    bindToggle('btnMotion', 'noMotion', 'reduce-motion', '動畫已關閉', '動畫已開啟');
    bindToggle('btnProjector', 'projector', 'projector', '☀ 投影模式：字放大、去掉紋理', '已回到平板模式');
    var bs = nav.querySelector('#btnSize'), SZ = ['', '標準', '大', '特大'];
    function syncSize(){ nav.querySelector('#sizeVal').textContent = SZ[store.get('size', 2)]; }
    bs.addEventListener('click', function(){ var n = store.get('size', 2) % 3 + 1; store.set('size', n); applySize(); syncSize(); sound.play('sel'); toast('字級：' + SZ[n]); });
    syncSize();
    if(window.BIO_ACCOUNT && BIO_ACCOUNT.ready) BIO_ACCOUNT.ready.then(function(){
      paintLv(); applySize(); syncSize(); applyFlags();
      if(!BIO_ACCOUNT.isTeacher) return;
      var a = document.createElement('a'); a.href = root + 'teacher.html'; a.textContent = '村長辦公室';
      if(current === 'teacher'){ a.className = 'active'; a.setAttribute('aria-current', 'page'); }
      nav.querySelector('.links').appendChild(a);
    }, function(){});
  }
  function applyFlags(){
    var h = document.documentElement;
    h.classList.toggle('projector', !!store.get('projector', false));
    h.classList.toggle('reduce-motion', !!store.get('noMotion', false));
  }
  function applySize(){ var h = document.documentElement, n = store.get('size', 2); h.classList.remove('size-1', 'size-3'); if(n !== 2) h.classList.add('size-' + n); }
  applyFlags(); applySize();

  /* ---------- 小工具 ---------- */
  var toastTimer;
  function toast(msg){
    var t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2400);
  }
  function shuffle(arr){ var a = arr.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
  function $(id){ return document.getElementById(id); }

  document.addEventListener('DOMContentLoaded', buildNav);

  window.B1 = {
    PORTAL_URL:PORTAL_URL, VIDEO_ID:VIDEO_ID, READY:READY, isReady:isReady, NAV:NAV, UNITS:UNITS, CONCEPTS:CONCEPTS, CARDS:CARDS, unitOf:unitOf,
    store:store, progress:progress, maker:maker, rewardOnce:rewardOnce, badges:badges, BADGE_LIST:BADGE_LIST,
    record:record, wrongBook:wrongBook, sound:sound, talk:talk, toast:toast, shuffle:shuffle, esc:esc, $:$
  };
})();
