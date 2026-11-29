/* =========================================================
   遊樂園班級排行榜：leaderboards/b2ch1-<遊戲>/<班級>/<班級-座號> = { s:分數, at:時間 }
   沒登入（例如在自己電腦雙擊開啟）時只記錄個人最高分。
   ========================================================= */
(function(){
  'use strict';
  function acct(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.user ? BIO_ACCOUNT : null; }
  function db(){ return window.firebase && firebase.database ? firebase.database() : null; }
  function ready(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.ready ? BIO_ACCOUNT.ready.catch(function(){}) : Promise.resolve(); }
  window.BOARD = {
    best: function(game){ return B1.store.get('best-b2ch1-' + game, 0); },
    submit: function(game, score){
      score = Math.max(0, Math.min(9999, Math.round(score)));
      var prev = BOARD.best(game), isNew = score > prev;
      if(isNew) B1.store.set('best-b2ch1-' + game, score);
      return ready().then(function(){
        var A = acct(), D = db(); if(!A || !A.sid || !D || !isNew) return isNew;
        var cls = A.sid.split('-')[0];
        return D.ref('leaderboards/b2ch1-' + game + '/' + cls + '/' + A.sid).set({ s:score, at:firebase.database.ServerValue.TIMESTAMP }).then(function(){ return isNew; }, function(){ return isNew; });
      });
    },
    top: function(game, el, cls){
      el.innerHTML = '<li class="dim">讀取中…</li>';
      return ready().then(function(){
        var A = acct(), D = db(); cls = cls || (A && A.sid ? A.sid.split('-')[0] : '');
        if(!A || !D || !cls){ el.innerHTML = '<li class="dim">登入學生帳號後，就能看到全班排行榜。你的最高分：' + BOARD.best(game) + '</li>'; return; }
        return D.ref('leaderboards/b2ch1-' + game + '/' + cls).orderByChild('s').limitToLast(10).get().then(function(s){
          var v = s.val() || {}, ids = Object.keys(v).sort(function(a, b){ return v[b].s - v[a].s; });
          el.innerHTML = ids.length ? ids.map(function(id, i){ var me = A.sid === id; return '<li' + (me ? ' class="me"' : '') + '><span>' + (i === 0 ? '👑 ' : '') + parseInt(id.split('-')[1], 10) + ' 號' + (me ? '（我）' : '') + '</span><b>' + v[id].s + '</b></li>'; }).join('') : '<li class="dim">還沒有人上榜，快來當第一名！</li>';
        }, function(){ el.innerHTML = '<li class="dim">排行榜暫時讀不到（請老師確認資料庫規則）。</li>'; });
      });
    }
  };
})();
