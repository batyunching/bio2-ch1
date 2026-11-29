/* =========================================================
   單元頁共用：任務卡、自我檢核 3 題、收工挑戰、分類箱、排序清單、分段按鈕、頁面小測驗
   任務 HTML：<section class="quest" id="1-3-c1" data-id="1-3-c1">…<button class="btn got"></button></section>
   ========================================================= */
(function(){
  'use strict';
  var $ = B1.$;

  function refreshMini(){
    var el = document.querySelector('[data-unit-progress]'); if(!el) return;
    var u = el.getAttribute('data-unit-progress'), p = B1.progress.unit(u);
    el.querySelector('i').style.width = (p.total ? p.done / p.total * 100 : 0) + '%';
    var t = document.querySelector('[data-unit-progress-text]'); if(t) t.textContent = p.done + ' / ' + p.total;
    var b = document.querySelector('[data-unit-badge]');
    if(b){ var info = B1.BADGE_LIST.filter(function(x){ return x.id === 'unit-' + u; })[0], has = B1.badges.has('unit-' + u);
      b.innerHTML = '<span class="badges" style="margin:0"><span class="bd' + (has ? '' : ' off') + '">' + CLAY.svg('badge', 48, { color:info.color, text:info.text }) + '</span></span><span class="dim" style="font-size:.82rem">' + (has ? '已得到「' + info.name + '」' : '收工挑戰通過可得「' + info.name + '」') + '</span>'; }
  }

  /* ---------- 任務卡 ---------- */
  function initQuests(){
    document.querySelectorAll('.quest').forEach(function(q){
      var id = q.getAttribute('data-id'), btn = q.querySelector('.got'), st = q.querySelector('.q-state');
      var title = (q.querySelector('.q-head h2') || {}).textContent || '';
      function hasCheck(){ return !!(window.SELFCHECK && SELFCHECK[id] && SELFCHECK[id].length >= 3); }
      function paint(){
        var on = B1.progress.isDone(id);
        q.classList.toggle('done', on);
        if(st) st.textContent = on ? '★ 完成' : '☆ 未完成';
        if(btn) btn.textContent = on ? '★ 已通過（再挑戰一次）' : '✂ 我會了！檢核 3 題';
      }
      function pass(){
        var first = !B1.progress.isDone(id);
        B1.progress.mark(id, true); paint(); refreshMini();
        if(first) B1.rewardOnce('card-' + id, 10, '任務完成：' + title);
        var p = B1.progress.unit(B1.unitOf(id));
        if(p.done === p.total) setTimeout(function(){ B1.toast('這裡的任務全部完成！可以做收工挑戰了'); }, 1200);
      }
      if(btn) btn.addEventListener('click', function(){ if(!hasCheck()){ pass(); return; } openCheck(id, title, pass); });
      q._paint = paint; paint();
    });
    var h = decodeURIComponent(location.hash.slice(1));
    if(h){ var t = document.getElementById(h); if(t) setTimeout(function(){ t.scrollIntoView({ block:'start' }); }, 300); }
    refreshMini();
    if(window.BIO_ACCOUNT && BIO_ACCOUNT.ready) BIO_ACCOUNT.ready.then(function(){ setTimeout(function(){
      refreshMini(); document.querySelectorAll('.quest').forEach(function(q){ if(q._paint) q._paint(); });
    }, 300); }, function(){});
  }

  /* ---------- 彈出視窗 ---------- */
  var ov = null, lastFocus = null;
  function overlay(){
    if(!ov){
      ov = document.createElement('div'); ov.className = 'overlay'; ov.hidden = true;
      ov.innerHTML = '<div class="dlg" role="dialog" aria-modal="true"><button class="icon-btn x" aria-label="關閉">✕</button><div class="ov-body"></div></div>';
      document.body.appendChild(ov);
      ov.querySelector('.x').addEventListener('click', closeOv);
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !ov.hidden) closeOv(); });
    }
    lastFocus = document.activeElement;
    var main = document.querySelector('main');
    ov.className = 'overlay ' + (main ? main.className.replace('wrap', '') : '');
    ov.hidden = false; document.body.style.overflow = 'hidden'; B1.sound.play('paper');
    var d = ov.querySelector('.dlg'); d.style.animation = 'none'; void d.offsetWidth; d.style.animation = '';
    return ov.querySelector('.ov-body');
  }
  function closeOv(){ if(!ov) return; ov.hidden = true; document.body.style.overflow = ''; if(lastFocus && lastFocus.focus) lastFocus.focus(); }

  function optionsHtml(q){
    var order = B1.shuffle(q.o.map(function(t, k){ return k; }));
    return '<ul class="opts">' + order.map(function(k){ return '<li><button type="button" data-k="' + k + '">' + q.o[k] + '</button></li>'; }).join('') + '</ul>';
  }

  /* ---------- 自我檢核：隨機 3 題，全對才算完成 ---------- */
  function openCheck(id, title, onPass){
    var body = overlay(), qs, i, score, results, pool = SELFCHECK[id];
    function dots(){ return '<div class="dots">' + qs.map(function(q, k){ return '<span class="' + (k < results.length ? (results[k] ? 'ok' : 'ng') : (k === i ? 'cur' : '')) + '"></span>'; }).join('') + '</div>'; }
    function start(){ qs = B1.shuffle(pool).slice(0, 3); i = 0; score = 0; results = []; render(); }
    function render(){
      if(i >= qs.length){
        var ok = score === qs.length;
        body.innerHTML = '<p class="dim">任務檢核｜' + B1.esc(title) + '</p>' + dots() +
          '<div class="talk" id="ckTalk"></div>' +
          '<div class="btns mt">' + (ok ? '<button class="btn" data-act="close">▶ 好</button>' : '<button class="btn ghost" data-act="close">回任務看重點</button><button class="btn" data-act="again">▶ 再挑戰一次</button>') + '</div>';
        B1.talk($('ckTalk'), [{ who:'小泡泡', mood:ok ? 'wow' : 'oops', t:ok ? '<b>3 題全對！任務完成！</b>得到 10 塊黏土，育苗村地圖上的進度也會增加喔。' : '答對 ' + score + ' / 3。要 3 題全對才算完成，回去再看一次重點，每次的題目都不一樣！' }]);
        B1.sound.play(ok ? 'win' : 'ng');
        if(ok) onPass();
        var b;
        if((b = body.querySelector('[data-act="close"]'))){ b.addEventListener('click', closeOv); b.focus(); }
        if((b = body.querySelector('[data-act="again"]'))) b.addEventListener('click', start);
        return;
      }
      var q = qs[i];
      body.innerHTML = '<p class="dim">任務檢核｜' + B1.esc(title) + '</p>' + dots() +
        '<h3>第 ' + (i + 1) + ' / 3 題</h3><p style="font-size:1.05rem;font-weight:700">' + q.q + '</p>' + optionsHtml(q) +
        '<div class="fb" aria-live="polite"></div><div class="exp-box" hidden></div>' +
        '<div class="btns mt"><button class="btn" data-act="next" hidden>' + (i === 2 ? '▶ 看結果' : '▶ 下一題') + '</button></div>';
      var answered = false;
      body.querySelectorAll('[data-k]').forEach(function(b){
        b.addEventListener('click', function(){
          if(answered) return; answered = true;
          var k = Number(b.getAttribute('data-k')), ok = k === q.a;
          b.classList.add(ok ? 'ok' : 'ng');
          if(!ok) body.querySelector('[data-k="' + q.a + '"]').classList.add('ok');
          var fb = body.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'ng'); fb.textContent = ok ? '○ 答對了！' : '✕ 答錯了，正確答案已標出。';
          B1.sound.play(ok ? 'ok' : 'ng');
          var ex = body.querySelector('.exp-box'); ex.hidden = false; ex.textContent = q.e;
          results.push(ok); if(ok) score++;
          B1.record(id, ok, q.m ? q.m[k] : '', id + '-s' + pool.indexOf(q), 'check');
          body.querySelector('.dots').outerHTML = dots();
          var nx = body.querySelector('[data-act="next"]'); nx.hidden = false; nx.focus();
          nx.addEventListener('click', function(){ i++; render(); });
        });
      });
    }
    start();
  }

  /* ---------- 收工挑戰：5 題，答對 4 題得到單元黏土徽章；3 顆毛線球＝可以錯的次數 ---------- */
  function finale(opts){
    var body = overlay(), qs, i, right, lives;
    var U = B1.UNITS[opts.unit], info = B1.BADGE_LIST.filter(function(x){ return x.id === 'unit-' + opts.unit; })[0];
    function yarns(){ var s = ''; for(var k = 0; k < 3; k++) s += k < lives ? '🧶' : '◯'; return s; }
    function head(){ return '<div class="boss-bar"><div>' + CLAY.svg('badge', 56, { color:info.color, text:info.text }) + '</div><div style="flex:1"><b>收工挑戰｜' + U.place + '</b><div class="meter" style="margin-top:4px"><i style="width:' + right / 4 * 100 + '%"></i></div><span class="dim" style="font-size:.8rem">作品完成度：答對 ' + right + ' / 4 題</span></div><div class="yarns" aria-label="還可以錯 ' + lives + ' 次">' + yarns() + '</div></div>'; }
    function start(){ qs = B1.shuffle(opts.pool).slice(0, 5); i = 0; right = 0; lives = 3; ask(); }
    function ask(){
      if(right >= 4) return win();
      if(lives <= 0 || i >= qs.length) return lose();
      var q = qs[i];
      body.innerHTML = head() + '<p class="dim" style="margin-top:12px">第 ' + (i + 1) + ' 題</p><p style="font-size:1.05rem;font-weight:700">' + q.q + '</p>' + optionsHtml(q) + '<div class="fb" aria-live="polite"></div><div class="exp-box" hidden></div><div class="btns mt"><button class="btn" data-act="go" hidden>▶ 繼續</button></div>';
      var done = false;
      body.querySelectorAll('[data-k]').forEach(function(b){
        b.addEventListener('click', function(){
          if(done) return; done = true;
          var k = Number(b.getAttribute('data-k')), ok = k === q.a;
          b.classList.add(ok ? 'ok' : 'ng'); if(!ok) body.querySelector('[data-k="' + q.a + '"]').classList.add('ok');
          B1.record(q.c, ok, q.m ? q.m[k] : '', q.id || '', 'finale');
          if(!ok && q.id) B1.wrongBook.add(q.id);
          if(ok) right++; else lives--;
          B1.sound.play(ok ? 'ok' : 'ng');
          body.querySelector('.boss-bar').outerHTML = head();
          var fb = body.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'ng'); fb.textContent = ok ? '○ 答對！作品又完成了一塊' : '✕ 用掉一顆毛線球';
          var ex = body.querySelector('.exp-box'); ex.hidden = false; ex.textContent = q.e;
          var go = body.querySelector('[data-act="go"]'); go.hidden = false; go.focus();
          go.addEventListener('click', function(){ i++; ask(); });
        });
      });
    }
    function win(){
      var first = B1.badges.add('unit-' + opts.unit, info.name);
      body.innerHTML = head() + '<div class="talk mt" id="fnTalk"></div><div class="btns mt"><button class="btn" data-act="close">▶ 回到' + U.place + '</button><a class="btn ghost" href="index.html">回育苗村地圖</a></div>';
      B1.talk($('fnTalk'), [{ who:'小泡泡', mood:'wow', t:'<b>收工！</b>' + (first ? '你得到了「' + info.name + '」，育苗村地圖上會亮起來喔！' : '徽章已經有了，複習得很扎實！'), run:function(){ if(first){ B1.maker.add(30, '收工挑戰通過'); refreshMini(); } else B1.maker.add(3); } }]);
      body.querySelector('[data-act="close"]').addEventListener('click', closeOv);
    }
    function lose(){
      body.innerHTML = head() + '<div class="talk mt" id="fnTalk"></div><div class="btns mt"><button class="btn" data-act="again">▶ 再做一次</button><button class="btn ghost" data-act="close">回去複習</button></div>';
      B1.talk($('fnTalk'), [{ who:'小泡泡', mood:'oops', t:'毛線球用完了…沒關係！答錯的題目已經放進「挑戰塔」的錯題本，複習一下馬上可以再做。' }]);
      body.querySelector('[data-act="again"]').addEventListener('click', start);
      body.querySelector('[data-act="close"]').addEventListener('click', closeOv);
    }
    start();
  }

  /* ---------- 分類箱：先點卡片，再點箱子 ---------- */
  function classify(el, items, bins, onDone, opt){
    opt = opt || {};
    el.innerHTML = '<div class="chips pool">' + B1.shuffle(items).map(function(it){ return '<button type="button" class="chip" data-bin="' + it.bin + '">' + it.t + '</button>'; }).join('') + '</div>' +
      '<div class="bins">' + bins.map(function(b){ return '<div class="bin" role="button" tabindex="0" data-id="' + b.id + '"><h4>' + b.name + '</h4><div class="chips"></div></div>'; }).join('') + '</div>' +
      '<div class="fb" aria-live="polite">' + (opt.tip || '先點一張卡片，再點它要放的箱子。') + '</div>';
    var picked = null, left = items.length, miss = 0, fb = el.querySelector('.fb');
    el.querySelectorAll('.pool .chip').forEach(function(c){
      c.addEventListener('click', function(){
        if(picked) picked.classList.remove('picked');
        picked = picked === c ? null : c; if(picked){ picked.classList.add('picked'); B1.sound.play('sel'); }
        el.querySelectorAll('.bin').forEach(function(b){ b.classList.toggle('hot', !!picked); });
      });
    });
    function drop(b){
      if(!picked) return;
      var ok = picked.getAttribute('data-bin').split('|').indexOf(b.getAttribute('data-id')) >= 0;
      if(ok){
        picked.classList.remove('picked'); picked.classList.add('ok'); picked.disabled = true;
        b.querySelector('.chips').appendChild(picked); left--; B1.sound.play('pop');
        fb.className = 'fb ok'; fb.textContent = '○ 正確！' + (left ? '還剩 ' + left + ' 張。' : '全部分類完成！');
        picked = null; el.querySelectorAll('.bin').forEach(function(x){ x.classList.remove('hot'); });
        if(opt.after) opt.after(b.querySelector('.chips').lastElementChild, b.getAttribute('data-id'), fb);
        if(!left && onDone) onDone(miss);
      } else {
        miss++; var p = picked; p.classList.remove('ng'); void p.offsetWidth; p.classList.add('ng'); B1.sound.play('ng');
        fb.className = 'fb ng'; fb.textContent = '✕ 不是這一箱，再想想。' + (opt.hint ? opt.hint(p.textContent) || '' : '');
        setTimeout(function(){ p.classList.remove('ng'); }, 400);
      }
    }
    el.querySelectorAll('.bin').forEach(function(b){
      b.addEventListener('click', function(){ drop(b); });
      b.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); drop(b); } });
    });
  }

  /* ---------- 排序清單（拖曳／點兩下交換／▲▼） ---------- */
  function sortable(ul, onChange){
    var picked = null;
    function renum(){ Array.prototype.forEach.call(ul.children, function(x, k){ var n = x.querySelector('.n'); if(n) n.textContent = k + 1; }); }
    function changed(){ Array.prototype.forEach.call(ul.children, function(x){ x.classList.remove('ok', 'ng'); }); renum(); B1.sound.play('pop'); if(onChange) onChange(); }
    function unpick(){ if(picked){ picked.classList.remove('picked'); picked = null; } }
    Array.prototype.forEach.call(ul.children, function(li){
      li.querySelectorAll('[data-mv]').forEach(function(btn){
        btn.addEventListener('click', function(e){
          e.stopPropagation(); unpick();
          if(btn.getAttribute('data-mv') === 'up' && li.previousElementSibling) ul.insertBefore(li, li.previousElementSibling);
          if(btn.getAttribute('data-mv') === 'down' && li.nextElementSibling) ul.insertBefore(li.nextElementSibling, li);
          changed();
        });
      });
      li.addEventListener('pointerdown', function(e){
        if(e.target.closest('button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
        e.preventDefault();
        var y0 = e.clientY, dragging = false;
        function place(y){
          var sibs = Array.prototype.filter.call(ul.children, function(x){ return x !== li; });
          for(var k = 0; k < sibs.length; k++){ var r = sibs[k].getBoundingClientRect(); if(y < r.top + r.height / 2){ if(sibs[k] !== li.nextElementSibling) ul.insertBefore(li, sibs[k]); return; } }
          if(ul.lastElementChild !== li) ul.appendChild(li);
        }
        function move(ev){ if(!dragging && Math.abs(ev.clientY - y0) > 6){ dragging = true; unpick(); li.classList.add('dragging'); } if(dragging) place(ev.clientY); }
        function up(){
          document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
          if(dragging){ li.classList.remove('dragging'); changed(); return; }
          if(!picked){ picked = li; li.classList.add('picked'); return; }
          if(picked === li){ unpick(); return; }
          var items = Array.prototype.slice.call(ul.children), from = items.indexOf(picked), to = items.indexOf(li);
          if(from < to) ul.insertBefore(picked, li.nextElementSibling); else ul.insertBefore(picked, li);
          unpick(); changed();
        }
        document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      });
    });
    renum();
  }
  function sortItems(ul, items){
    ul.innerHTML = B1.shuffle(items).map(function(t){ var key = typeof t === 'string' ? t : t.key, html = typeof t === 'string' ? t : t.html;
      return '<li data-t="' + B1.esc(key) + '"><span class="n"></span><span class="t">' + html + '</span><button type="button" data-mv="up" aria-label="上移">▲</button><button type="button" data-mv="down" aria-label="下移">▼</button></li>'; }).join('');
  }

  /* ---------- 分段按鈕 ---------- */
  function seg(el, onChange){
    var btns = el.querySelectorAll('button');
    btns.forEach(function(b){ b.addEventListener('click', function(){ btns.forEach(function(x){ x.setAttribute('aria-pressed', x === b); }); B1.sound.play('sel'); onChange(b.getAttribute('data-v')); }); });
    var first = el.querySelector('[aria-pressed="true"]') || btns[0];
    btns.forEach(function(x){ x.setAttribute('aria-pressed', x === first); });
    onChange(first.getAttribute('data-v'));
  }

  /* 收工挑戰按鈕：題目＝本單元所有檢核題 */
  function bindFinale(unit, btn){
    btn.addEventListener('click', function(){
      var pool = [];
      B1.CARDS[unit].forEach(function(c){ (SELFCHECK[c] || []).forEach(function(q, i){ pool.push({ id:c + '-s' + i, c:c, q:q.q, o:q.o, a:q.a, e:q.e, m:q.m || {} }); }); });
      finale({ unit:unit, pool:pool });
    });
  }

  /* ---------- 配對：先點上面的卡片，再點下面的答案 ----------
     match(grid, chips, fb, [{id, name, svg, ans}], concept, rewardKey, opt) */
  function match(grid, chips, fb, items, concept, rewardKey, opt){
    opt = opt || {};
    var picked = null, done = 0;
    grid.innerHTML = items.map(function(c){ return '<button type="button" class="cellcard" data-id="' + c.id + '">' + (c.svg || '') + '<div class="nm">' + c.name + '</div><div class="ans">？</div></button>'; }).join('');
    chips.innerHTML = B1.shuffle(items).map(function(c){ return '<button type="button" class="chip" data-id="' + c.id + '">' + c.ans + '</button>'; }).join('');
    grid.querySelectorAll('.cellcard').forEach(function(b){
      b.addEventListener('click', function(){
        if(b.classList.contains('ok')) return;
        grid.querySelectorAll('.cellcard').forEach(function(x){ x.classList.remove('picked'); });
        picked = picked === b ? null : b; if(picked){ b.classList.add('picked'); B1.sound.play('sel'); fb.className = 'fb'; fb.textContent = '選好了！再點下面的答案。'; }
      });
    });
    chips.querySelectorAll('.chip').forEach(function(ch){
      ch.addEventListener('click', function(){
        if(!picked){ fb.className = 'fb'; fb.textContent = '先點上面的一張卡片喔。'; return; }
        var id = picked.getAttribute('data-id'), want = items.filter(function(c){ return c.id === id; })[0].ans;
        if(ch.getAttribute('data-id') === id || ch.textContent === want){
          picked.classList.remove('picked'); picked.classList.add('ok'); picked.querySelector('.ans').textContent = ch.textContent;
          ch.remove(); picked = null; done++; B1.sound.play('pop');
          fb.className = 'fb ok'; fb.textContent = done === items.length ? '○ 全部配對完成！' + (opt.doneText || '') : '○ 配對成功！還有 ' + (items.length - done) + ' 個。';
          B1.record(concept, true, '', 'match-' + id, 'page');
          if(done === items.length){ B1.sound.play('win'); if(rewardKey) B1.rewardOnce(rewardKey, 3, '配對完成'); }
        } else {
          picked.classList.remove('ng'); void picked.offsetWidth; picked.classList.add('ng'); B1.sound.play('ng');
          fb.className = 'fb ng'; fb.textContent = '✕ 不太對，再想想。' + (opt.hint || '');
          B1.record(concept, false, '', 'match-' + id, 'page');
        }
      });
    });
  }
  /* 檢查排序清單 */
  function checkOrder(ul, order, fb, concept, rewardKey, okText){
    var lis = Array.prototype.slice.call(ul.children), n = 0;
    lis.forEach(function(li, k){ var ok = li.getAttribute('data-t') === order[k]; li.classList.toggle('ok', ok); li.classList.toggle('ng', !ok); if(ok) n++; });
    if(n === order.length){ fb.className = 'fb ok'; fb.innerHTML = '○ 全對！' + (okText || ''); B1.sound.play('win'); if(rewardKey) B1.rewardOnce(rewardKey, 3, '排序全對'); B1.record(concept, true, '', 'sort', 'page'); return true; }
    fb.className = 'fb ng'; fb.textContent = '✕ 對了 ' + n + ' / ' + order.length + ' 個，紅框的位置再想想。'; B1.sound.play('ng'); B1.record(concept, false, '', 'sort', 'page'); return false;
  }
  /* 收工挑戰按鈕：題目＝這個單元的所有檢核題 */
  function finaleFor(unit, btn){
    btn.addEventListener('click', function(){
      var pool = [];
      B1.CARDS[unit].forEach(function(c){ (SELFCHECK[c] || []).forEach(function(q, i){ pool.push({ id:c + '-s' + i, c:c, q:q.q, o:q.o, a:q.a, e:q.e, m:q.m || {} }); }); });
      finale({ unit:unit, pool:pool });
    });
  }

  /* ---------- 數字作答小按鈕組 ---------- */
  function numPick(el, nums, ans, onAnswer){
    el.innerHTML = nums.map(function(n){ return '<button type="button" data-n="' + n + '">' + n + '</button>'; }).join('');
    el.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        var ok = Number(b.getAttribute('data-n')) === ans;
        el.querySelectorAll('button').forEach(function(x){ x.classList.remove('ok', 'ng'); });
        b.classList.add(ok ? 'ok' : 'ng'); B1.sound.play(ok ? 'ok' : 'ng');
        onAnswer(ok, Number(b.getAttribute('data-n')));
      });
    });
  }

  /* ---------- 定格翻頁機：frames=[{t,s,d:function(){return svg 內容}}] ---------- */
  function flipbook(stageEl, capEl, framesEl, frames, concept, rewardKey, vb){
    vb = vb || '0 0 480 240';
    var cur = 0, timer = null, seen = {};
    framesEl.innerHTML = '<button type="button" data-a="prev" aria-label="上一格">◀</button>' +
      frames.map(function(f, i){ return '<button type="button" data-i="' + i + '" aria-label="第 ' + (i + 1) + ' 格：' + f.t + '">' + (i + 1) + '</button>'; }).join('') +
      '<button type="button" data-a="next" aria-label="下一格">▶</button><button type="button" data-a="play" style="padding:0 14px">🎬 定格播放</button>';
    function show(i){
      cur = Math.max(0, Math.min(frames.length - 1, i)); seen[cur] = 1;
      stageEl.innerHTML = '<svg viewBox="' + vb + '" role="img" aria-label="' + frames[cur].t + '：' + frames[cur].s + '">' + frames[cur].d() + '</svg>';
      capEl.innerHTML = frames[cur].t + '<small>' + frames[cur].s + '</small>';
      framesEl.querySelectorAll('[data-i]').forEach(function(b){ b.setAttribute('aria-pressed', Number(b.getAttribute('data-i')) === cur); });
      B1.sound.play('paper');
      if(Object.keys(seen).length === frames.length && rewardKey){ if(B1.rewardOnce(rewardKey, 2, '翻頁機看完了')) B1.record(concept, true, '', rewardKey, 'page'); }
    }
    function stop(){ clearInterval(timer); timer = null; framesEl.querySelector('[data-a="play"]').textContent = '🎬 定格播放'; }
    framesEl.addEventListener('click', function(e){
      var b = e.target.closest('button'); if(!b) return;
      var a = b.getAttribute('data-a');
      if(a === 'play'){
        if(timer){ stop(); return; }
        b.textContent = '⏸ 暫停'; show(0);
        timer = setInterval(function(){ if(cur >= frames.length - 1){ stop(); return; } show(cur + 1); }, 1100);
        return;
      }
      stop();
      if(a === 'prev') show(cur - 1); else if(a === 'next') show(cur + 1); else show(Number(b.getAttribute('data-i')));
    });
    show(0);
  }

  /* ---------- 頁面上的小問答：miniQ(el, 題目, [選項…], 正確索引, 詳解, 概念, 迷思{索引:'M?'}) ---------- */
  function miniQ(el, q, opts, ans, exp, concept, myth, rewardKey){
    var order = B1.shuffle(opts.map(function(t, k){ return k; }));
    el.innerHTML = '<p style="margin:.2em 0;font-weight:700">' + q + '</p><ul class="opts">' + order.map(function(k){ return '<li><button type="button" data-k="' + k + '">' + opts[k] + '</button></li>'; }).join('') + '</ul><div class="fb" aria-live="polite"></div>';
    el.querySelectorAll('[data-k]').forEach(function(b){
      b.addEventListener('click', function(){
        var k = Number(b.getAttribute('data-k')), ok = k === ans;
        el.querySelectorAll('[data-k]').forEach(function(x){ x.classList.remove('ok', 'ng'); });
        b.classList.add(ok ? 'ok' : 'ng'); B1.sound.play(ok ? 'ok' : 'ng');
        var fb = el.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'ng'); fb.innerHTML = (ok ? '○ 答對了！' : '✕ 再想想。') + (ok ? exp : '');
        B1.record(concept, ok, (!ok && myth && myth[k]) ? myth[k] : '', 'mq-' + (rewardKey || concept), 'page');
        if(ok && rewardKey) B1.rewardOnce(rewardKey, 2, '小問答答對');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initQuests);
  window.UNIT = { miniQ:miniQ, numPick:numPick, flipbook:flipbook, bindFinale:bindFinale, match:match, checkOrder:checkOrder, finaleFor:finaleFor, openCheck:openCheck, finale:finale, classify:classify, sortable:sortable, sortItems:sortItems, seg:seg, refreshMini:refreshMini, closeOv:closeOv, overlay:overlay };
})();
