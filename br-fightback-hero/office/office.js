/* 說明會頁：「你是哪一種人？」上面放「AI 員工辦公室」入口卡，點了全螢幕彈出辦公室，關掉回原本的課程介紹（原內容不動） */
(function () {
  var IMG = 'https://cdn.jsdelivr.net/gh/bulipu424301-alt/course-videos@9d9857e/br-fightback-hero/office/';
  var POS = {OWEN:[18,11.7],PRO:[41.7,17.4],NOVA:[27,23],VERA:[53.6,28.8],RINGO:[3,35.1],ZOE:[43,35],PENNY:[65,39.6],BRUNO:[24,43],FELIX:[54.7,46.8],HUGO:[42.5,53.5]};
  var ROLE = {OWEN:'行銷總監',PRO:'右腦市場顧問',NOVA:'IG流量優化師',VERA:'市場情報員',RINGO:'私域專員',ZOE:'社群經理',PENNY:'SEO專員',BRUNO:'廣告投放顧問',FELIX:'設計總監',HUGO:'開隊教練'};
  var AUD = {
    work: {team:['ZOE','FELIX','NOVA','OWEN'], time:['09:10','10:40','12:30','15:20'],
      msg:{ZOE:'早安，下週要發的 3 篇公司貼文，<mark>草稿排好了</mark>。你只要挑一篇改語氣，其他照排程走。',
        FELIX:'明天開會的簡報，我把 12 頁整理成<mark>同一套版型</mark>，圖表也換成一眼看得懂的樣子。',
        NOVA:'你下班經營的副業帳號，這週 3 篇的開頭寫好了，<mark>發布前我會逐句再看一次</mark>。',
        OWEN:'這個月的報表我先整理成三個重點，<mark>主管可能會問的地方都標起來了</mark>。'},
      decide:[['Z','下週三篇貼文照排程發'],['F','簡報改用這套版型']]},
    brand: {team:['ZOE','NOVA','RINGO','BRUNO'], time:['09:00','12:30','21:30','18:00'],
      msg:{ZOE:'這週要發什麼我排好了：<mark>週一知識、週三案例、週五生活</mark>，三篇草稿都在這。',
        NOVA:'明天那篇 IG 的開頭我改過了，<mark>發布前逐句幫你把關</mark>，確認沒問題再發。',
        RINGO:'晚安，<mark>3 位問完就沒回的客人</mark>，追蹤訊息幫你寫好了。我改成<mark>直接回數字就好</mark>，對方不用打字。你看過再送，不會自己發出去。',
        BRUNO:'三組廣告我比過了，<mark>B 組花最多、來問的人最少</mark>，建議先停掉，等你決定。'},
      decide:[['Z','本週三篇貼文照排程發'],['B','B 組廣告先停掉']]},
    boss: {team:['OWEN','PRO','VERA','HUGO'], time:['09:30','11:00','14:10','17:00'],
      msg:{OWEN:'下季的行銷方向我整理成<mark>一頁</mark>，三個選項的優缺點都寫上了。',
        PRO:'這三個方向我從客人的角度看過，<mark>第二個最容易被記住</mark>，理由寫在下面。',
        VERA:'三家同業這個月的動作整理好了，<mark>有一家開始經營 LINE 會員</mark>，值得注意。',
        HUGO:'團隊的 AI 工作流程，我先寫成<mark>一份大家照著做的步驟</mark>，可以先挑一個部門試。'},
      decide:[['O','下季行銷方向選第二個'],['H','先從行銷部試新流程']]}
  };

  var CSS = '' +
  '#bro-entry,#bro-modal,#bro-modal *{box-sizing:border-box;font-family:"Noto Sans TC","PingFang TC",sans-serif;-webkit-tap-highlight-color:transparent}' +
  '#bro-modal button{font-family:inherit;margin:0;line-height:normal}' +
  '.bro-serif{font-family:"Noto Serif TC",serif!important;font-weight:900}' +
  '.bro-hl{background:linear-gradient(transparent 62%,#FFD52E 62%,#FFD52E 92%,transparent 92%);padding:0 2px}' +
  '#bro-entry{position:relative;max-width:640px;margin:0 auto 18px;border-radius:18px;overflow:hidden;cursor:pointer;background:#ecebe8;box-shadow:0 8px 24px rgba(0,0,0,.35);color:#1a1a1a;text-align:left}' +
  '#bro-entry img{display:block;width:100%;height:200px;object-fit:cover;object-position:60% 40%;margin:0}' +
  '#bro-entry .bro-et{position:absolute;inset:0;padding:16px 18px;background:linear-gradient(90deg,rgba(239,238,235,.97) 0%,rgba(239,238,235,.86) 50%,rgba(239,238,235,0) 78%)}' +
  '.bro-ek{font-size:11px;font-weight:700;color:#8a8780;letter-spacing:.12em}' +
  '.bro-eh{font-size:23px;line-height:1.3;margin-top:4px;color:#1a1a1a}' +
  '.bro-eb{display:inline-flex;align-items:center;gap:8px;margin-top:14px;background:#1a1a1a;color:#fff;font-weight:900;font-size:14px;border-radius:999px;padding:7px 8px 7px 15px}' +
  '.bro-eb i{font-style:normal;width:22px;height:22px;border-radius:50%;background:#FFD52E;color:#1a1a1a;display:flex;align-items:center;justify-content:center;font-size:12px;animation:broNudge 1.2s infinite}' +
  '@keyframes broNudge{50%{transform:translateX(3px)}}' +
  '#bro-modal{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:#cfcdc8;transform:translateY(100%);visibility:hidden;transition:transform .4s cubic-bezier(.2,.8,.2,1),visibility 0s .4s;color:#1a1a1a;text-align:left}' +
  '#bro-modal.bro-show{transform:none;visibility:visible;transition:transform .4s cubic-bezier(.2,.8,.2,1)}' +
  '#bro-modal .bro-close{position:sticky;top:10px;margin:10px 10px -46px auto;display:block;z-index:60;background:#1a1a1a;color:#fff;border:none;border-radius:999px;padding:8px 13px;font-weight:700;font-size:12.5px;box-shadow:0 4px 12px rgba(0,0,0,.2);cursor:pointer}' +
  '.bro-page{max-width:430px;margin:0 auto;background:linear-gradient(#efeeeb,#e6e5e1);min-height:100%;overflow:hidden}' +
  '.bro-pad{padding:0 18px}' +
  '.bro-h1{font-size:30px;line-height:1.3;text-align:center;margin:4px 0 0;color:#1a1a1a}' +
  '.bro-sub{font-size:13.5px;color:#6b6862;text-align:center;margin-top:8px;line-height:1.6}' +
  '.bro-blk{display:flex;align-items:center;justify-content:center;gap:10px;margin:16px auto 0;width:fit-content;background:#1a1a1a;color:#fff;font-weight:900;font-size:15px;border-radius:999px;padding:9px 10px 9px 20px;box-shadow:0 6px 16px rgba(0,0,0,.18);cursor:pointer;border:none}' +
  '.bro-blk i{font-style:normal;width:26px;height:26px;border-radius:50%;background:#FFD52E;color:#1a1a1a;display:flex;align-items:center;justify-content:center;font-size:12px}' +
  '.bro-blk.bro-w{background:#fff;color:#1a1a1a}' +
  '.bro-sec{padding:28px 0 26px}' +
  '.bro-office{position:relative;margin-top:14px}' +
  '.bro-office img{display:block;width:100%;margin:0}' +
  '.bro-lb{position:absolute;transform:translateY(-50%);display:flex;align-items:center;gap:4px;background:#fff;border-radius:999px;padding:2px 7px 2px 6px;font-size:9.5px;font-weight:700;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.12);transition:all .35s;border:none;color:#1a1a1a}' +
  '.bro-lb .bro-d{width:6px;height:6px;border-radius:50%;background:#7bc47f}' +
  '.bro-lb small{font-size:8px;color:#999;font-weight:500;letter-spacing:.04em}' +
  '.bro-lb.bro-off{opacity:.35}' +
  '.bro-lb.bro-on{background:#1a1a1a;color:#fff;font-size:10.5px;padding:3px 8px 3px 7px;box-shadow:0 3px 10px rgba(0,0,0,.25);z-index:2;cursor:pointer;animation:broPop .5s}' +
  '.bro-lb.bro-on .bro-d{background:#FFD52E;animation:broBlink 1.4s infinite}' +
  '.bro-lb.bro-on small{color:#FFD52E}' +
  '.bro-lb.bro-on.bro-done .bro-d{background:#7bc47f;animation:none}' +
  '@keyframes broPop{0%{transform:translateY(-50%) scale(.6)}70%{transform:translateY(-50%) scale(1.12)}100%{transform:translateY(-50%) scale(1)}}' +
  '@keyframes broBlink{50%{opacity:.25}}' +
  '.bro-tabs{display:flex;gap:6px;justify-content:center;margin-top:14px;padding:0 10px}' +
  '.bro-tab{font-size:12.5px;font-weight:700;background:#fff;border-radius:999px;padding:7px 12px;box-shadow:0 2px 6px rgba(0,0,0,.08);color:#555;border:none;cursor:pointer;white-space:nowrap}' +
  '.bro-tab.bro-on{background:#1a1a1a;color:#FFD52E}' +
  '.bro-hint{text-align:center;font-size:12.5px;color:#6b6862;margin-top:10px}' +
  '.bro-hint b{background:#FFD52E;color:#1a1a1a;border-radius:999px;padding:1px 9px;font-size:12px}' +
  '.bro-team{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 18px 0}' +
  '.bro-mem{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:8px 10px;box-shadow:0 2px 8px rgba(0,0,0,.07);cursor:pointer;border:2px solid transparent;text-align:left;color:#1a1a1a}' +
  '.bro-mem b{flex:none;width:30px;height:30px;border-radius:50%;background:#FFD52E;display:flex;align-items:center;justify-content:center;font-size:13px}' +
  '.bro-mem>div{min-width:0}.bro-mem .bro-n{font-size:13px;font-weight:900;line-height:1.2}.bro-mem .bro-r{font-size:10px;color:#888;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '.bro-mem .bro-s{margin-left:auto;flex:none;font-size:9.5px;font-weight:900;border-radius:999px;padding:1px 7px;background:#1a1a1a;color:#FFD52E;white-space:nowrap}' +
  '.bro-mem.bro-done{border-color:#e3e1dc}.bro-mem.bro-done .bro-s{background:#e8f4e8;color:#3d8a42}' +
  '.bro-prog{display:flex;justify-content:center;margin-top:14px}' +
  '.bro-chk{display:flex;align-items:center;gap:6px;background:#fff;border-radius:999px;padding:5px 12px 5px 6px;font-size:12.5px;font-weight:900;box-shadow:0 4px 12px rgba(0,0,0,.12)}' +
  '.bro-chk i{font-style:normal;width:20px;height:20px;border-radius:50%;background:#FFD52E;display:flex;align-items:center;justify-content:center;font-size:11px}' +
  '.bro-chk span{font-size:15px;margin-left:4px}' +
  '.bro-chk.bro-bump{animation:broBump .4s}@keyframes broBump{50%{transform:scale(1.15)}}' +
  '.bro-skip{font-size:12px;color:#6b6862;text-decoration:underline;cursor:pointer;text-align:center;margin-top:12px}' +
  '.bro-dim{position:absolute;inset:0;background:rgba(239,238,235,.6);opacity:0;pointer-events:none;transition:opacity .25s;z-index:3}' +
  '.bro-dim.bro-show{opacity:1;pointer-events:auto}' +
  '.bro-panel{position:absolute;z-index:4;left:50%;top:6px;width:calc(100% - 40px);max-width:330px;background:#fff;border-radius:16px;box-shadow:0 14px 40px rgba(0,0,0,.2);padding:12px 14px 10px;transform:translate(-50%,12px) scale(.96);opacity:0;pointer-events:none;transition:all .28s}' +
  '.bro-panel.bro-show{transform:translate(-50%,0) scale(1);opacity:1;pointer-events:auto}' +
  '.bro-ph{display:flex;align-items:center;gap:9px}' +
  '.bro-av{width:36px;height:36px;border-radius:50%;background:#FFD52E;font-weight:900;display:flex;align-items:center;justify-content:center;position:relative}' +
  '.bro-av:after{content:"";position:absolute;right:0;bottom:1px;width:9px;height:9px;border-radius:50%;background:#7bc47f;border:2px solid #fff}' +
  '.bro-ph b{font-size:14px;display:block;line-height:1.2}.bro-ph small{font-size:10.5px;color:#999}' +
  '.bro-x{margin-left:auto!important;color:#999;font-size:16px;cursor:pointer;padding:4px 6px;background:none;border:none}' +
  '.bro-st{display:flex;gap:6px;margin-top:7px;font-size:10px;color:#888}' +
  '.bro-st span{background:#f3f2ef;border-radius:999px;padding:1px 8px}' +
  '.bro-st span.bro-y:before{content:"● ";color:#FFD52E}' +
  '.bro-msg{margin-top:9px;background:#f7f6f3;border-radius:10px;padding:10px 11px;font-size:13px;line-height:1.65;min-height:96px;color:#1a1a1a}' +
  '.bro-msg mark{background:#FFE45C;padding:0 1px;color:inherit}' +
  '.bro-typing{display:inline-flex;gap:4px;padding:6px 0}' +
  '.bro-typing i{width:6px;height:6px;border-radius:50%;background:#bbb;animation:broTy 1s infinite}' +
  '.bro-typing i:nth-child(2){animation-delay:.15s}.bro-typing i:nth-child(3){animation-delay:.3s}' +
  '@keyframes broTy{50%{transform:translateY(-4px);background:#888}}' +
  '.bro-acts{display:flex;gap:6px;margin-top:8px}' +
  '.bro-acts button{flex:1;text-align:center;font-size:12.5px;font-weight:900;border-radius:999px;padding:8px 0;background:#f3f2ef;border:none;cursor:pointer;color:#1a1a1a}' +
  '.bro-acts button.bro-g{background:#1a1a1a;color:#FFD52E}' +
  '.bro-note{font-size:10.5px;color:#999;text-align:center;margin-top:6px}' +
  '#bro-decide{display:none}#bro-decide.bro-show{display:block;animation:broRise .5s}' +
  '@keyframes broRise{from{opacity:0;transform:translateY(16px)}}' +
  '.bro-boxpic{height:210px;object-fit:cover;object-position:50% 62%;display:block;width:100%;margin:0}' +
  '.bro-rv{margin:-24px 18px 0;position:relative;background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 6px 18px rgba(0,0,0,.08)}' +
  '.bro-rv .bro-t{font-size:12px;font-weight:900;background:#FFD52E;border-radius:999px;padding:1px 10px;display:inline-block}' +
  '.bro-rv .bro-row{display:flex;align-items:center;gap:8px;margin-top:9px;font-size:13px}' +
  '.bro-rv .bro-row b{flex:none;width:26px;height:26px;border-radius:50%;background:#1a1a1a;color:#FFD52E;display:flex;align-items:center;justify-content:center;font-size:11px}' +
  '.bro-yn{margin-left:auto;display:flex;gap:5px;flex:none}' +
  '.bro-yn button{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;border:none;cursor:pointer;background:#f3f2ef;color:#999;padding:0}' +
  '.bro-yn button.bro-ok.bro-sel{background:#7bc47f;color:#fff}.bro-yn button.bro-no.bro-sel{background:#e0453a;color:#fff}' +
  '.bro-end{display:none;margin-top:10px;font-size:12.5px;font-weight:700;color:#3d8a42}' +
  '.bro-sess{display:flex;gap:8px;margin:14px 18px 0}' +
  '.bro-sess button{flex:1;background:#fff;border-radius:12px;padding:9px 12px;font-size:12px;color:#6b6862;box-shadow:0 2px 6px rgba(0,0,0,.06);border:2px solid #fff;text-align:left;cursor:pointer}' +
  '.bro-sess button b{display:block;color:#1a1a1a;font-size:16px}' +
  '.bro-sess button span{display:inline-block;margin-top:5px;background:#1a1a1a;color:#FFD52E;font-weight:900;border-radius:999px;padding:2px 9px;font-size:11.5px}' +
  '.bro-again{display:block;margin:12px auto 0;font-size:12.5px;color:#6b6862;text-decoration:underline;background:none;border:none;cursor:pointer}';

  var HTML = '' +
  '<button class="bro-close" id="bro-closeBtn" aria-label="關閉">✕ 回課程介紹</button>' +
  '<div class="bro-page">' +
  '<div class="bro-sec" id="bro-hero"><div class="bro-pad"><div class="bro-ek" style="text-align:center">AI 員工辦公室</div>' +
  '<div class="bro-h1 bro-serif">10 位 AI 員工<br><span class="bro-hl">已經在上班了</span></div>' +
  '<div class="bro-sub">一個人做不完的事，<br>他們分工接手，交件給你看。</div></div>' +
  '<div class="bro-office"><img src="' + IMG + 'o_office.jpg" alt="AI 員工辦公室"></div>' +
  '<button class="bro-blk" id="bro-goIn">選你的身分<i>▼</i></button></div>' +
  '<div class="bro-sec" id="bro-room" style="padding-top:8px"><div class="bro-pad"><div class="bro-h1 bro-serif" style="font-size:22px">你是哪一種人？</div>' +
  '<div class="bro-sub" style="margin-top:2px">選一個，看今天誰幫你上班</div></div>' +
  '<div class="bro-tabs"><button class="bro-tab" data-aud="work">上班族</button><button class="bro-tab" data-aud="brand">個人品牌・小品牌</button><button class="bro-tab" data-aud="boss">企業老闆</button></div>' +
  '<div class="bro-office" id="bro-office"><img src="' + IMG + 'o_office.jpg" alt=""><div id="bro-labels"></div><div class="bro-dim" id="bro-dim"></div>' +
  '<div class="bro-panel" id="bro-panel"><div class="bro-ph"><div class="bro-av" id="bro-pAv"></div><div><b id="bro-pRole"></b><small id="bro-pName"></small></div><button class="bro-x" id="bro-pX" aria-label="關閉">✕</button></div>' +
  '<div class="bro-st"><span class="bro-y">剛交件</span><span id="bro-pTime"></span></div><div class="bro-msg" id="bro-pMsg"></div>' +
  '<div class="bro-acts"><button class="bro-g" id="bro-pOk">收下</button><button id="bro-pLater">先放著</button></div>' +
  '<div class="bro-note">示範情境，說明會會實際操作給你看</div></div></div>' +
  '<div id="bro-after" style="display:none"><div class="bro-prog"><div class="bro-chk" id="bro-chk"><i>✓</i>今日交件<span id="bro-cnt">0／4</span></div></div>' +
  '<div class="bro-hint" id="bro-hint"><b>點名牌</b>　看他今天交了什麼給你</div><div class="bro-team" id="bro-team"></div>' +
  '<div class="bro-skip" id="bro-skip">先不看了，直接報名</div></div></div>' +
  '<div class="bro-sec" id="bro-decide" style="padding-top:0"><img class="bro-boxpic" src="' + IMG + 'o_submit.jpg" alt="交件箱">' +
  '<div class="bro-rv"><span class="bro-t">有 2 件要你決定</span><div id="bro-rvList"></div><div class="bro-end" id="bro-rvEnd">✓ 決定好了，他們會照你說的繼續做</div></div></div>' +
  '<div class="bro-sec" id="bro-cta" style="padding-top:10px"><div class="bro-pad"><div class="bro-h1 bro-serif" style="font-size:28px"><span class="bro-hl">免費線上說明會</span></div>' +
  '<div class="bro-sub">直播示範這間辦公室怎麼運作，從 0 開始講。</div></div>' +
  '<div class="bro-sess"><button data-s="12/10"><b>12/10（四）</b>晚上 8:00・線上<br><span>免費報名</span></button><button data-s="12/17"><b>12/17（四）</b>晚上 8:00・線上<br><span>免費報名</span></button></div>' +
  '<button class="bro-blk bro-w" id="bro-back">回去看完整課程介紹<i>↩</i></button>' +
  '<button class="bro-again" id="bro-again">換一種身分再看一次</button></div>' +
  '</div>';

  var entryEl = null;
  /* 放在「你是哪一種人？」選身分區塊的正上方；找不到就放課程簡介最上面 */
  function firstBlock(host) {
    var aud = host.querySelector('div[style*="outline-offset: 26px"],div[style*="outline-offset:26px"]');
    if (aud) { var p = aud; while (p.parentElement && p.parentElement !== host) p = p.parentElement; if (p.parentElement === host) return p; }
    for (var i = 0; i < host.children.length; i++) { if (host.children[i].tagName !== 'STYLE') return host.children[i]; }
    return null;
  }
  function setup() {
    if (!/\/courses\/aibusiness/.test(location.pathname)) return;
    var host = document.querySelector('#section-description .ck-content');
    if (!host) return;
    /* 已經裝好：頁面重畫把入口卡洗掉的話，放回最上面 */
    if (entryEl) { if (!host.contains(entryEl)) host.insertBefore(entryEl, firstBlock(host)); return; }

    if (!document.getElementById('bro-font')) {
      var lk = document.createElement('link'); lk.id = 'bro-font'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@900&display=swap';
      document.head.appendChild(lk);
    }
    var st = document.createElement('style'); st.id = 'bro-css'; st.textContent = CSS; document.head.appendChild(st);

    var entry = document.createElement('div');
    entry.id = 'bro-entry'; entry.setAttribute('role', 'button'); entry.setAttribute('tabindex', '0');
    entry.innerHTML = '<img src="' + IMG + 'o_office.jpg" alt="AI 員工辦公室">' +
      '<div class="bro-et"><div class="bro-ek">AI 員工辦公室</div><div class="bro-eh bro-serif">10 位 AI 員工<br><span class="bro-hl">已經在上班了</span></div>' +
      '<div class="bro-eb">進辦公室看看 <i>→</i></div></div>';
    entryEl = entry;
    host.insertBefore(entry, firstBlock(host));

    var M = document.createElement('div');
    M.id = 'bro-modal'; M.setAttribute('role', 'dialog'); M.setAttribute('aria-modal', 'true');
    M.innerHTML = HTML; document.body.appendChild(M);

    var $ = function (id) { return document.getElementById('bro-' + id); };
    var all = function (sel) { return Array.prototype.slice.call(M.querySelectorAll(sel)); };
    var cur = null, done = {}, open = null, t = null, bodyOv = '';
    function goTo(el, off) { M.scrollTo({ top: el.getBoundingClientRect().top - M.getBoundingClientRect().top + M.scrollTop - (off || 10), behavior: 'smooth' }); }
    function renderLabels() {
      var h = '';
      for (var k in POS) {
        var a = cur && AUD[cur].team.indexOf(k) > -1;
        h += '<button class="bro-lb ' + (cur ? (a ? 'bro-on' : 'bro-off') : '') + (done[k] ? ' bro-done' : '') + '" data-e="' + k + '" style="left:' + POS[k][0] + '%;top:' + POS[k][1] + '%"' + (a ? '' : ' tabindex="-1"') + '><i class="bro-d"></i>' + ROLE[k] + '<small>' + k + '</small></button>';
      }
      $('labels').innerHTML = h;
      all('.bro-lb.bro-on').forEach(function (b) { b.onclick = function () { openPanel(b.getAttribute('data-e')); }; });
    }
    function renderTeam() {
      var A = AUD[cur], h = '';
      A.team.forEach(function (k) { h += '<button class="bro-mem' + (done[k] ? ' bro-done' : '') + '" data-e="' + k + '"><b>' + k[0] + '</b><div><div class="bro-n">' + k + '</div><div class="bro-r">' + ROLE[k] + '</div></div><span class="bro-s">' + (done[k] ? '已看' : '交件') + '</span></button>'; });
      $('team').innerHTML = h;
      all('.bro-mem').forEach(function (b) { b.onclick = function () { openPanel(b.getAttribute('data-e')); goTo($('office'), 20); }; });
      var n = A.team.filter(function (k) { return done[k]; }).length;
      $('cnt').textContent = n + '／4';
      $('hint').style.display = n ? 'none' : 'block';
    }
    function choose(a) {
      cur = a; done = {}; closePanel(); $('decide').classList.remove('bro-show');
      all('.bro-tab').forEach(function (b) { b.classList.toggle('bro-on', b.getAttribute('data-aud') === a); });
      $('after').style.display = 'block'; renderLabels(); renderTeam();
      var h = '';
      AUD[a].decide.forEach(function (d, i) { h += '<div class="bro-row"><b>' + d[0] + '</b>' + d[1] + '<span class="bro-yn"><button class="bro-ok" aria-label="同意">✓</button><button class="bro-no" aria-label="不同意">✕</button></span></div>'; });
      $('rvList').innerHTML = h; $('rvEnd').style.display = 'none';
      all('.bro-yn button').forEach(function (b) {
        b.onclick = function () {
          Array.prototype.forEach.call(b.parentNode.children, function (c) { c.classList.remove('bro-sel'); });
          b.classList.add('bro-sel');
          if (all('.bro-yn .bro-sel').length === 2) { $('rvEnd').style.display = 'block'; setTimeout(function () { goTo($('cta'), 20); }, 700); }
        };
      });
    }
    function openPanel(k) {
      open = k; var A = AUD[cur];
      $('pAv').textContent = k[0]; $('pRole').textContent = ROLE[k]; $('pName').textContent = k;
      $('pTime').textContent = '今天 ' + A.time[A.team.indexOf(k)];
      $('pMsg').innerHTML = '<span class="bro-typing"><i></i><i></i><i></i></span>';
      $('dim').classList.add('bro-show'); $('panel').classList.add('bro-show');
      clearTimeout(t); t = setTimeout(function () { $('pMsg').innerHTML = A.msg[k]; }, 650);
    }
    function closePanel(mark) {
      if (open && mark) {
        done[open] = true; renderLabels(); renderTeam();
        var c = $('chk'); c.classList.remove('bro-bump'); void c.offsetWidth; c.classList.add('bro-bump');
        if (AUD[cur].team.every(function (k) { return done[k]; })) {
          setTimeout(function () { $('decide').classList.add('bro-show'); goTo($('decide'), 10); }, 450);
        }
      }
      open = null; $('dim').classList.remove('bro-show'); $('panel').classList.remove('bro-show');
    }
    function show() { bodyOv = document.body.style.overflow; document.body.style.overflow = 'hidden'; M.scrollTop = 0; M.classList.add('bro-show'); }
    function shut() { M.classList.remove('bro-show'); document.body.style.overflow = bodyOv; }
    function enroll(s) {
      /* 關掉彈窗，按頁面上原本那場的「免費報名」 */
      shut();
      var btns = Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) { return /NT\$0/.test(b.innerText) && b.getBoundingClientRect().width > 0; });
      for (var i = 0; i < btns.length; i++) {
        var p = btns[i];
        for (var j = 0; j < 6 && p; j++) { p = p.parentElement; if (p && /12\/(10|17)/.test(p.innerText)) break; }
        if (p && p.innerText.indexOf(s) > -1) { btns[i].click(); return; }
      }
      if (btns[0]) btns[0].click();
    }
    $('pOk').onclick = function () { closePanel(true); };
    $('pLater').onclick = function () { closePanel(true); };
    $('pX').onclick = function () { closePanel(false); };
    $('dim').onclick = function () { closePanel(false); };
    all('.bro-tab').forEach(function (b) { b.onclick = function () { choose(b.getAttribute('data-aud')); }; });
    all('.bro-sess button').forEach(function (b) { b.onclick = function () { enroll(b.getAttribute('data-s')); }; });
    $('goIn').onclick = function () { goTo($('room'), 0); };
    $('skip').onclick = function () { goTo($('cta'), 20); };
    $('again').onclick = function () { goTo($('room'), 0); };
    $('back').onclick = shut;
    $('closeBtn').onclick = shut;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && M.classList.contains('bro-show')) shut(); });
    entry.onclick = show;
    entry.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } };
    renderLabels();
  }
  setup();
  var n = 0, iv = setInterval(function () { setup(); if (++n > 40) clearInterval(iv); }, 500);
})();
