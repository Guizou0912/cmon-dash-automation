// GABARIT MOTION « Chiffre + téléphone » (feed 1080x1350, 7 s) : chiffre clé en haut, téléphone avec l'INTERFACE RÉELLE de l'app.
// Règle (Tsiory, 30.11.2026) : les cas d'usage montrent toujours une vraie image de l'interface dans le téléphone, jamais une photo générée.
// Écran : fan card HCC recomposée avec les calques officiels (assets/elements/targeta_davant.png + elements_davant.png).
// Si des captures réelles existent dans assets/interface/ (PNG), mettre l'une d'elles à la place de .fc (img plein écran, object-fit:cover).
// Exemple : UC03 (Bilan de saison Blue Penguin × HCC 2025-2026, slides 2 et 8).
const path = require('path'), { pathToFileURL } = require('url');
const el = f => pathToFileURL(path.join(__dirname, '../../assets/elements', f)).href;
const as = f => pathToFileURL(path.join(__dirname, '../../assets', f)).href;
module.exports = {
  format: 'motion', taille: 'feed', theme: 'navy', dur: 7,
  out: 'BP_CASUSAGE_EXEMPLE_TELEPHONE.mp4',
  css: `
.halo{position:absolute;width:800px;height:800px;border-radius:50%;left:360px;top:450px;background:radial-gradient(circle,rgba(64,228,252,.20) 0%,rgba(64,228,252,.06) 45%,rgba(11,27,51,0) 70%)}
.fig{font-size:178px;margin-top:30px}
.line{margin-top:14px;max-width:900px}
.phone{position:absolute;left:570px;top:465px;width:385px;height:760px;border-radius:58px;background:#0B1B33;border:3px solid #5B6578;box-shadow:0 40px 90px rgba(0,0,0,.55),inset 0 0 0 9px #14213D;padding:20px}
.notch{position:absolute;left:50%;top:22px;width:110px;height:28px;margin-left:-55px;border-radius:20px;background:#0B1B33;z-index:3}
.screen{position:relative;width:100%;height:100%;border-radius:40px;overflow:hidden;background:#0B1B33}
.appbar{position:absolute;left:0;right:0;top:0;height:86px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:12px}
.appbar img{height:30px}
.fc{position:absolute;left:22px;right:22px;top:100px;aspect-ratio:1291/2032;border-radius:22px;overflow:hidden;background:url('${el('targeta_davant.png')}') center/cover}
.fc .bot{position:absolute;left:0;right:0;bottom:0;width:100%}
.fc .txt{position:absolute;left:0;right:0;bottom:44px;text-align:center;color:#fff}
.fc .stars{font:600 13px Inter;letter-spacing:6px;color:#fff;opacity:.9}
.fc .nick{font:700 30px Outfit;letter-spacing:.5px;margin-top:6px}
.fc .mem{font:400 13px Inter;opacity:.85;margin-top:2px}
.tag{position:absolute;left:64px;top:620px;width:440px}
.tag p{font:400 30px/1.45 Inter;color:var(--fg2)}
.tag b{color:#fff;font-weight:600}
.foot{padding-right:0}
.src{max-width:420px}`,
  body: `<div class="halo" id="halo"></div>
<div class="kicker" id="kicker">Cas d’usage · la base fans</div><div class="rule" id="rule"></div>
<div class="fig" id="figw"><span id="fig">0</span></div>
<p class="line" id="line">comptes inscrits au HCC, dont <b>787 fans actifs</b>.</p>
<div class="tag" id="tag"><p>Chaque fan a sa <b>fan card</b> dans l’app : billets scannés, achats et interactions y sont reconnus.</p></div>
<div class="phone" id="phone"><div class="notch"></div><div class="screen">
 <div class="appbar"><img src="${as('logo_blanc.png')}"></div>
 <div class="fc" id="fc"><img class="bot" src="${el('elements_davant.png')}"><div class="txt"><div class="nick">NICKNAME</div><div class="mem">CyberMembre : #1</div></div></div>
</div></div>
<div class="foot" id="foot"><div><p class="src">Source : Bilan de saison Blue Penguin × HCC 2025-2026, slides 2 et 8 (dashboard, juin 2026)</p><p class="url" style="margin-top:10px">bluepenguin.ch</p></div></div>`,
  script: `function render(t){
  set('kicker',1); $('rule').style.transform='scaleX(1)';
  up('figw',t,0.05,0.4,30); count('fig',t,0.05,0.85,1723,0,'');
  up('line',t,0.45,0.45,20);
  const k=oC(p(t,0.9,0.9)); set('phone',k,'translateY('+((1-k)*120)+'px)'); set('halo',k);
  up('tag',t,1.6,0.6,20);
  up('brand',t,2.7,0.6,16); outro(t,2.7);
}`,
  sons: [[0.0, 'kit/whoosh.ogg', 0.4], ...[0, 1, 2, 3].map(k => [0.08 + k * 0.18, k % 2 ? 'tick/fs721514.ogg' : 'kit/tick.ogg', 0.3]),
    [0.9, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', 0.55], [0.95, 'transition/fs-786514-swoosh-v2.ogg', 0.35],
    [2.65, 'kit/whoosh.ogg', 0.35], [3.1, 'pop/fs527522.ogg', 0.45]],
};
