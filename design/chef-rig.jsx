// Şef chef rig v2 — premium mascot. Layered SVG; every slot is its own <g id>, anchored in a fixed local space.
// Front (viewBox 0 -36 240 276): head (120,114) · hat → crown (120,58) · face (120,114) · neck (120,184) · chest (120,206) · hands at the end of each arm (shoulders 78,188 / 162,188).
// Side (game poses): head centre (130,104). Hats are the same drawing scaled .88 at (128,56).
// Moods: idle listening speaking thinking sleeping happy hello goodbye surprised confused sorry working success (+ aliases).
const CHF_DEFAULT = { aura:'peach', hat:'toque', top:'jacket', apron:'bib', acc:'none' };
const CHF_AURA = { sky:'#9ED3FF', peach:'#FFC7A6', mint:'#A9EBCB', lilac:'#CDB8FF', butter:'#FFE49A', rose:'#FFB8CB', coral:'#FF9E8A', cobalt:'#6F9BFF' };
const CHF_TOP = { jacket:['#FFFFFF','#E3D3C2'], stripe:['#2F4BA8','#F4F7FF'], blazer:['#2F5BD6','#1B3C9A'], polo:['#1FA97A','#0F7A56'] };
const CHF_TOP_LINE = { jacket:'#E2D2C0', stripe:'#22398A', blazer:'#183690', polo:'#0E6E4D' };
const CHF_APRON = { bib:['#FFF3E4','#FF8A3D'], denim:['#4C72D6','#F4F7FF'], terracotta:['#D9694A','#FFE7D6'], forest:['#2F7D5B','#D7F5E4'], plum:['#7A4A9E','#EBDDFA'], sunny:['#F2B233','#7A4A12'] };
const CHF_INK = '#3A2430', CHF_MOUTH = '#7C2D3B', CHF_TONGUE = '#FF8E8E', CHF_CHEEK = '#FF8F7E', CHF_LINE = '#DE9C74', CHF_HAIR = ['#F39C58', '#C0602D'], CHF_ORANGE = '#FF8A3D';
const CHF_SKIN = ['#FFF8EF', '#F2C29A'];
const chfHeadD = (cx, t, m, b, w) => `M${cx} ${t}C${cx + w * .67} ${t} ${cx + w} ${t + (m - t) * .43} ${cx + w} ${m}C${cx + w} ${m + (b - m) * .63} ${cx + w * .57} ${b} ${cx} ${b}C${cx - w * .57} ${b} ${cx - w} ${m + (b - m) * .63} ${cx - w} ${m}C${cx - w} ${t + (m - t) * .43} ${cx - w * .67} ${t} ${cx} ${t}Z`;
const chfBodyD = (cx, t, b, w) => { const m = t + (b - t) * .6; return `M${cx} ${t}C${cx + w * .65} ${t} ${cx + w} ${t + (m - t) * .49} ${cx + w} ${m}C${cx + w} ${m + (b - m) * .69} ${cx + w * .59} ${b} ${cx} ${b}C${cx - w * .59} ${b} ${cx - w} ${m + (b - m) * .69} ${cx - w} ${m}C${cx - w} ${t + (m - t) * .49} ${cx - w * .65} ${t} ${cx} ${t}Z`; };
const CHF_HEAD_D = chfHeadD(120, 55, 116, 172, 70);
const CHF_BODY_D = chfBodyD(120, 154, 233, 51);
const CHF_SHEAD_D = chfHeadD(130, 50, 104, 156, 62);
const CHF_SBODY_D = chfBodyD(124, 146, 214, 38);
const CHF_BUST = { head:[120,114], face:[120,114], eyes:[[94,124,1],[146,124,1]], mouth:[120,151], cheeks:[[78,146],[162,146]], neck:[120,184], chest:[120,206], shoulders:[[78,188],[162,188]] };

// a = left arm angle, b = right arm angle (deg; 0 = straight down, + rotates clockwise). t = head tilt, h = hat tilt.
const CHF_STATES = {
  idle:      { eyes:'open',   mouth:'closed', a:34,  b:-34,  cheek:.6 },
  listening: { eyes:'wide',   mouth:'closed', brows:'up', a:40, b:-40, t:-7, h:-4, cheek:.65 },
  speaking:  { eyes:'open',   mouth:'talk',   a:30,  b:-56,  cheek:.65 },
  thinking:  { eyes:'look',   mouth:'hmm',    brows:'think', a:30, b:150, t:6, h:4, fx:'dots', noItem:true, front:true, cheek:.5 },
  sleeping:  { eyes:'closed', mouth:'o',      a:20,  b:-20,  t:9, h:12, fx:'zzz', cheek:.45, aura:.32 },
  happy:     { eyes:'happy',  mouth:'smile',  a:150, b:-150, fx:'sparkle', cheek:.95 },
  hello:     { eyes:'open',   mouth:'smile',  a:150, b:-34,  t:-4, cheek:.8 },
  goodbye:   { eyes:'happy',  mouth:'closed', a:142, b:-30,  t:5, h:3, cheek:.75 },
  surprised: { eyes:'wide',   mouth:'o',      brows:'high', a:110, b:-110, fx:'bang', cheek:.5 },
  confused:  { eyes:'look2',  mouth:'wavy',   brows:'confused', a:30, b:-160, t:11, h:-6, fx:'q', noItem:true, front:true, cheek:.5 },
  sorry:     { eyes:'sad',    mouth:'frown',  brows:'sad', a:-18, b:18, t:-5, h:-8, fx:'sweat', cheek:.55 },
  working:   { eyes:'down',   mouth:'tongue', a:-8,  b:30,   t:3, fx:'pot', prop:'stir', cheek:.7 },
  success:   { eyes:'wink',   mouth:'smile',  a:128, b:-34,  thumb:true, fx:'heart', cheek:.9 },
};
const CHF_ALIAS = { talking:'speaking', celebrating:'happy', wave:'hello', bye:'goodbye', error:'sorry', cooking:'working', done:'success', connecting:'idle' };
const CHEF_STATE_LIST = [['idle','Idle'],['listening','Listening'],['speaking','Speaking'],['thinking','Thinking'],['sleeping','Sleeping'],['happy','Happy · celebrating'],['hello','Hello wave'],['goodbye','Goodbye wave'],['surprised','Surprised'],['confused','Confused'],['sorry','Sorry · error'],['working','Working · cooking'],['success','Success']];
const CHF_POSES = {
  idle:{ dy:0, lean:0, legF:8, legB:-8, armF:16, armB:-16, mouth:'closed', eyes:'open' },
  run1:{ dy:-4, lean:8, legF:42, legB:-34, armF:-44, armB:40, mouth:'small', eyes:'open' },
  run2:{ dy:-4, lean:8, legF:-34, legB:42, armF:40, armB:-44, mouth:'small', eyes:'open' },
  jump:{ dy:-20, lean:-4, legF:40, legB:14, armF:155, armB:140, mouth:'wide', eyes:'wide' },
  fall:{ dy:-6, lean:6, legF:20, legB:-24, armF:120, armB:-116, mouth:'o', eyes:'wide' },
  win:{ dy:-10, lean:-3, legF:14, legB:-14, armF:160, armB:-158, mouth:'smile', eyes:'happy' },
  lose:{ dy:4, lean:10, legF:4, legB:-4, armF:-6, armB:8, mouth:'frown', eyes:'sad' },
};
const CHEF_CATALOG = {
  aura:[['sky',1],['peach',1],['mint',1],['lilac',0],['butter',0],['rose',0],['coral',0],['cobalt',0]],
  hat:[['toque',1],['beret',0],['bandana',1],['cap',0],['crown',0],['party',0]],
  top:[['jacket',1],['stripe',1],['blazer',0],['polo',0]],
  apron:[['bib',1],['denim',1],['terracotta',0],['forest',0],['plum',0],['sunny',0]],
  acc:[['spoon',1],['bowtie',1],['whisk',0],['glasses',0],['scarf',0],['mitt',0]],
};

const CHF_CSS = `.chf,.chf-side{overflow:visible}
.chf g{transform-box:view-box}
.chf .chf-root,.chf .chf-sway{transform-origin:120px 234px}
.chf .chf-head{transform-origin:120px 172px;transform:rotate(var(--t,0deg))}
.chf .chf-hatw{transform-origin:0 14px;transform:rotate(var(--h,0deg))}
.chf .chf-arm{transform-origin:0 0;transform:rotate(var(--a,0deg))}
.chf .chf-aura{transform-origin:120px 128px}
.chf .chf-blink{transform-box:fill-box;transform-origin:50% 50%;animation:chfBlink 5.2s ease-in-out infinite}
.chf .chf-talk{transform-box:fill-box;transform-origin:50% 0;animation:chfTalk 1.5s ease-in-out infinite}
.chf .chf-fx{transform-box:fill-box;transform-origin:50% 50%}
.chf-idle .chf-root,.chf-goodbye .chf-root,.chf-confused .chf-root{animation:chfBreathe 3.6s ease-in-out infinite}
.chf-idle .chf-sway{animation:chfSway 7.2s ease-in-out -.6s infinite}
.chf-idle .chf-head{animation:chfHeadSway 7.2s ease-in-out -.3s infinite}
.chf-idle .chf-hatw{animation:chfHatSway 7.2s ease-in-out infinite}
.chf-idle .chf-armL{--s:5deg;animation:chfSwing 3.6s ease-in-out infinite}
.chf-idle .chf-armR{--s:-5deg;animation:chfSwing 3.6s ease-in-out -.4s infinite}
.chf-listening .chf-root{animation:chfBreathe 2.6s ease-in-out infinite}
.chf-listening .chf-sway{animation:chfLean 2.6s ease-in-out infinite}
.chf-listening .chf-head{animation:chfNod 2.6s ease-in-out -.2s infinite}
.chf-listening .chf-hatw{animation:chfHatNod 2.6s ease-in-out infinite}
.chf-listening .chf-aura{animation:chfPulse 2.6s ease-in-out infinite}
.chf-speaking .chf-root{animation:chfTalkSquash .75s ease-in-out infinite}
.chf-speaking .chf-head{animation:chfBob .75s ease-in-out infinite alternate}
.chf-speaking .chf-hatw{animation:chfHatBob .75s ease-in-out .12s infinite alternate}
.chf-speaking .chf-armR{animation:chfGesture 3s ease-in-out infinite}
.chf-speaking .chf-armL{--s:5deg;animation:chfSwing 1.5s ease-in-out infinite}
.chf-thinking .chf-root{animation:chfBreathe 4s ease-in-out infinite}
.chf-thinking .chf-head{animation:chfPonder 4s ease-in-out infinite}
.chf-thinking .chf-hatw{animation:chfHatSway 4s ease-in-out .3s infinite}
.chf-thinking .chf-armR{animation:chfTap 1.1s cubic-bezier(.5,0,.5,1) infinite}
.chf-thinking .chf-dot{animation:chfDot 1.8s ease-in-out infinite}
.chf-thinking .chf-dot:nth-child(2){animation-delay:.3s}.chf-thinking .chf-dot:nth-child(3){animation-delay:.6s}
.chf-sleeping .chf-root{animation:chfSleep 5s ease-in-out infinite}
.chf-sleeping .chf-head{animation:chfDoze 5s ease-in-out infinite}
.chf-sleeping .chf-hatw{animation:chfHatDoze 5s ease-in-out .4s infinite}
.chf-sleeping .chf-aura{animation:chfDim 5s ease-in-out infinite}
.chf-sleeping .chf-z{animation:chfZ 4.5s ease-out infinite}
.chf-sleeping .chf-z:nth-child(2){animation-delay:-1.5s}.chf-sleeping .chf-z:nth-child(3){animation-delay:-3s}
.chf-happy .chf-root{animation:chfHop 1.3s cubic-bezier(.33,0,.4,1) infinite}
.chf-happy .chf-head{animation:chfHeadHop 1.3s ease-in-out .05s infinite}
.chf-happy .chf-hatw{animation:chfHatHop 1.3s ease-in-out .1s infinite}
.chf-happy .chf-armL{--s:14deg;animation:chfCheer .65s ease-in-out infinite alternate}
.chf-happy .chf-armR{--s:-14deg;animation:chfCheer .65s ease-in-out infinite alternate}
.chf-happy .chf-spark{animation:chfTwinkle 2.6s ease-in-out infinite}
.chf-happy .chf-spark:nth-child(2){animation-delay:-.6s}.chf-happy .chf-spark:nth-child(3){animation-delay:-1.2s}.chf-happy .chf-spark:nth-child(4){animation-delay:-1.8s}.chf-happy .chf-spark:nth-child(5){animation-delay:-2.2s}
.chf-hello .chf-root{animation:chfBounce 1.6s ease-in-out infinite}
.chf-hello .chf-armL{animation:chfWave 1.6s ease-in-out infinite}
.chf-hello .chf-head{animation:chfHeadSway 1.6s ease-in-out infinite}
.chf-hello .chf-hatw{animation:chfHatSway 1.6s ease-in-out .15s infinite}
.chf-goodbye .chf-armL{animation:chfWaveSlow 2.4s ease-in-out infinite}
.chf-goodbye .chf-sway{animation:chfSway 4.8s ease-in-out infinite}
.chf-goodbye .chf-head{animation:chfHeadSway 4.8s ease-in-out .3s infinite}
.chf-goodbye .chf-hatw{animation:chfHatSway 4.8s ease-in-out .6s infinite}
.chf-surprised .chf-root{animation:chfJump 2.6s cubic-bezier(.3,0,.3,1) infinite}
.chf-surprised .chf-hatw{animation:chfHatPop 2.6s ease-out .05s infinite}
.chf-surprised .chf-arm{animation:chfFlail 2.6s ease-in-out infinite}
.chf-surprised .chf-bang{animation:chfBang 2.6s ease-out infinite}
.chf-confused .chf-head{animation:chfTiltQ 3.2s ease-in-out infinite}
.chf-confused .chf-hatw{animation:chfHatSway 3.2s ease-in-out .3s infinite}
.chf-confused .chf-armR{animation:chfScratch 1.8s ease-in-out infinite}
.chf-confused .chf-q{animation:chfQ 2.4s ease-in-out infinite}
.chf-sorry .chf-root{transform:translateY(2px) scale(1.02,.97);animation:chfDroop 4s ease-in-out infinite}
.chf-sorry .chf-head{animation:chfSad 4s ease-in-out infinite}
.chf-sorry .chf-hatw{animation:chfHatSad 4s ease-in-out .3s infinite}
.chf-sorry .chf-sweat{animation:chfSweat 2.8s ease-in infinite}
.chf-working .chf-sway{animation:chfSway 2.8s ease-in-out infinite}
.chf-working .chf-head{animation:chfHeadSway 2.8s ease-in-out .2s infinite}
.chf-working .chf-hatw{animation:chfHatSway 2.8s ease-in-out .4s infinite}
.chf-working .chf-armR{animation:chfStir 1.4s ease-in-out infinite}
.chf-working .chf-armL{--s:-3deg;animation:chfSwing 1.4s ease-in-out infinite}
.chf-working .chf-steam{animation:chfSteam 3s ease-out infinite}
.chf-working .chf-steam:nth-child(2){animation-delay:-1s}.chf-working .chf-steam:nth-child(3){animation-delay:-2s}
.chf-success .chf-root{animation:chfNodHop 2.4s ease-in-out infinite}
.chf-success .chf-armL{animation:chfThumb 2.4s cubic-bezier(.3,1.4,.5,1) infinite}
.chf-success .chf-hatw{animation:chfHatNodS 2.4s ease-in-out .08s infinite}
.chf-success .chf-heart{animation:chfHeart 2.4s ease-out infinite}
@keyframes chfBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
@keyframes chfTalk{0%{transform:scale(.9,.18)}12%{transform:scale(.95,.6)}24%{transform:scale(1,1)}36%{transform:scale(.92,.3)}48%{transform:scale(.95,.62)}60%{transform:scale(.88,.18)}72%{transform:scale(1,.95)}86%{transform:scale(.94,.45)}100%{transform:scale(.9,.18)}}
@keyframes chfBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(.99,1.016)}}
@keyframes chfSway{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
@keyframes chfHeadSway{0%,100%{transform:rotate(calc(var(--t,0deg) - 1.6deg))}50%{transform:rotate(calc(var(--t,0deg) + 1.6deg))}}
@keyframes chfHatSway{0%,100%{transform:rotate(calc(var(--h,0deg) - 3deg))}50%{transform:rotate(calc(var(--h,0deg) + 3deg))}}
@keyframes chfSwing{0%,100%{transform:rotate(var(--a))}50%{transform:rotate(calc(var(--a) + var(--s,5deg)))}}
@keyframes chfLean{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(-3.5deg) scale(1.025)}}
@keyframes chfNod{0%,100%{transform:rotate(var(--t))}50%{transform:rotate(calc(var(--t) - 3deg)) translateY(1.5px)}}
@keyframes chfHatNod{0%,100%{transform:rotate(var(--h))}50%{transform:rotate(calc(var(--h) - 6deg))}}
@keyframes chfPulse{0%,100%{transform:scale(.93);opacity:.7}50%{transform:scale(1.07);opacity:1}}
@keyframes chfTalkSquash{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,.985)}}
@keyframes chfBob{0%{transform:rotate(calc(var(--t) - 2deg))}100%{transform:rotate(calc(var(--t) + 2deg)) translateY(-2px)}}
@keyframes chfHatBob{0%{transform:rotate(calc(var(--h) - 3.5deg))}100%{transform:rotate(calc(var(--h) + 3.5deg))}}
@keyframes chfGesture{0%,100%{transform:rotate(var(--a))}30%{transform:rotate(calc(var(--a) - 30deg))}45%{transform:rotate(calc(var(--a) - 20deg))}60%{transform:rotate(calc(var(--a) - 32deg))}80%{transform:rotate(var(--a))}}
@keyframes chfPonder{0%,100%{transform:rotate(var(--t))}50%{transform:rotate(calc(var(--t) + 3deg))}}
@keyframes chfTap{0%,100%{transform:rotate(var(--a))}40%{transform:rotate(calc(var(--a) + 9deg))}55%{transform:rotate(calc(var(--a) - 2deg))}70%{transform:rotate(var(--a))}}
@keyframes chfDot{0%,100%{opacity:.35;transform:translateY(0) scale(.85)}40%{opacity:1;transform:translateY(-4px) scale(1)}}
@keyframes chfSleep{0%,100%{transform:scale(1.02,.975)}50%{transform:scale(.985,1.03)}}
@keyframes chfDoze{0%,100%{transform:rotate(var(--t)) translateY(1px)}50%{transform:rotate(calc(var(--t) - 3deg))}}
@keyframes chfHatDoze{0%,100%{transform:rotate(var(--h))}50%{transform:rotate(calc(var(--h) - 4deg))}}
@keyframes chfDim{0%,100%{opacity:.26}50%{opacity:.42}}
@keyframes chfZ{0%{opacity:0;transform:translate(0,0) scale(.6)}20%{opacity:.95}100%{opacity:0;transform:translate(16px,-34px) scale(1.15)}}
@keyframes chfHop{0%,92%,100%{transform:translateY(0) scale(1,1)}12%{transform:translateY(0) scale(1.07,.93)}30%{transform:translateY(-8px) scale(.95,1.07)}50%{transform:translateY(-18px) scale(.99,1.02)}70%{transform:translateY(0) scale(1.08,.92)}82%{transform:translateY(0) scale(.98,1.02)}}
@keyframes chfHeadHop{0%,100%{transform:rotate(var(--t))}55%{transform:rotate(calc(var(--t) + 2deg))}78%{transform:rotate(calc(var(--t) - 2deg))}}
@keyframes chfHatHop{0%,100%{transform:rotate(var(--h))}30%{transform:rotate(calc(var(--h) - 4deg)) translateY(2px)}55%{transform:rotate(calc(var(--h) + 5deg)) translateY(-4px)}78%{transform:rotate(calc(var(--h) - 3deg)) translateY(1px)}90%{transform:rotate(calc(var(--h) + 1deg))}}
@keyframes chfCheer{0%{transform:rotate(var(--a))}100%{transform:rotate(calc(var(--a) + var(--s)))}}
@keyframes chfTwinkle{0%,100%{opacity:0;transform:scale(.3) rotate(0deg)}30%,55%{opacity:1;transform:scale(1) rotate(25deg)}80%{opacity:0;transform:scale(.4) rotate(45deg)}}
@keyframes chfBounce{0%,50%,100%{transform:translateY(0) scale(1,1)}25%,75%{transform:translateY(-3px) scale(.99,1.015)}}
@keyframes chfWave{0%,100%{transform:rotate(var(--a))}15%{transform:rotate(calc(var(--a) + 18deg))}30%{transform:rotate(calc(var(--a) - 12deg))}45%{transform:rotate(calc(var(--a) + 18deg))}60%{transform:rotate(calc(var(--a) - 8deg))}75%{transform:rotate(var(--a))}}
@keyframes chfWaveSlow{0%,100%{transform:rotate(calc(var(--a) - 14deg))}50%{transform:rotate(calc(var(--a) + 14deg))}}
@keyframes chfJump{0%,44%,100%{transform:translateY(0) scale(1,1)}6%{transform:translateY(0) scale(1.07,.92)}16%{transform:translateY(-16px) scale(.93,1.08)}28%{transform:translateY(0) scale(1.06,.94)}36%{transform:translateY(0) scale(.98,1.02)}}
@keyframes chfHatPop{0%,6%,52%,100%{transform:rotate(var(--h))}18%{transform:translateY(-10px) rotate(calc(var(--h) - 8deg))}32%{transform:translateY(0) rotate(calc(var(--h) + 5deg))}42%{transform:rotate(calc(var(--h) - 2deg))}}
@keyframes chfFlail{0%,6%,50%,100%{transform:rotate(var(--a))}18%{transform:rotate(calc(var(--a) * 1.15))}32%{transform:rotate(calc(var(--a) * .94))}}
@keyframes chfBang{0%,8%{opacity:0;transform:scale(.5)}20%{opacity:1;transform:scale(1.05)}30%,60%{opacity:1;transform:scale(1)}82%,100%{opacity:0;transform:scale(.9)}}
@keyframes chfTiltQ{0%,100%{transform:rotate(var(--t))}50%{transform:rotate(calc(var(--t) + 4deg))}}
@keyframes chfScratch{0%,50%,100%{transform:rotate(var(--a))}10%,30%{transform:rotate(calc(var(--a) + 9deg))}20%,40%{transform:rotate(calc(var(--a) - 2deg))}}
@keyframes chfQ{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-4px) rotate(6deg)}}
@keyframes chfDroop{0%,100%{transform:translateY(2px) scale(1.02,.97)}50%{transform:translateY(3px) scale(1.03,.96)}}
@keyframes chfSad{0%,100%{transform:rotate(var(--t)) translateY(2px)}50%{transform:rotate(calc(var(--t) - 2deg)) translateY(3.5px)}}
@keyframes chfHatSad{0%,100%{transform:rotate(var(--h))}50%{transform:rotate(calc(var(--h) - 3deg))}}
@keyframes chfSweat{0%{opacity:0;transform:translateY(-4px) scale(.7)}20%{opacity:1;transform:translateY(0) scale(1)}75%{opacity:1;transform:translateY(10px)}100%{opacity:0;transform:translateY(14px)}}
@keyframes chfStir{0%,100%{transform:rotate(var(--a))}25%{transform:rotate(calc(var(--a) + 9deg)) translateX(-2px)}50%{transform:rotate(calc(var(--a) + 17deg))}75%{transform:rotate(calc(var(--a) + 8deg)) translateX(2px)}}
@keyframes chfSteam{0%{opacity:0;transform:translateY(4px) scaleX(.8)}30%{opacity:.8}100%{opacity:0;transform:translateY(-16px) scaleX(1.2)}}
@keyframes chfNodHop{0%,44%,100%{transform:translateY(0) scale(1,1)}10%{transform:translateY(0) scale(1.04,.96)}22%{transform:translateY(-6px) scale(.98,1.03)}34%{transform:translateY(0) scale(1.03,.97)}}
@keyframes chfThumb{0%,100%{transform:rotate(calc(var(--a) - 14deg))}20%,80%{transform:rotate(var(--a))}}
@keyframes chfHatNodS{0%,8%,50%,100%{transform:rotate(var(--h))}24%{transform:translateY(-4px) rotate(calc(var(--h) - 5deg))}38%{transform:rotate(calc(var(--h) + 3deg))}}
@keyframes chfHeart{0%{opacity:0;transform:translateY(6px) scale(.3)}18%{opacity:1;transform:translateY(0) scale(1.12)}28%{transform:scale(1)}75%{opacity:1;transform:translateY(-10px) scale(1)}100%{opacity:0;transform:translateY(-16px) scale(.95)}}
.chf-still *{animation:none!important}.chf-still .chf-talk{transform:scale(.95,.62)}
@media (prefers-reduced-motion:reduce){.chf *,.chf-side *{animation:none!important}.chf .chf-talk{transform:scale(.95,.62)}}`;
const chfInjectCSS = () => { let s = document.getElementById('chf-css'); if (!s) { s = document.createElement('style'); s.id = 'chf-css'; document.head.appendChild(s); } s.textContent = CHF_CSS; };
chfInjectCSS();

const chfLimb = (p, deg, len) => [p[0] + Math.sin(deg * Math.PI / 180) * len, p[1] + Math.cos(deg * Math.PI / 180) * len];
const chfU = (r, k) => `url(#${r}${k})`;

const chfDefs = (r, aura, headD, bodyD) => (
  <>
    <radialGradient id={r + 'au'}><stop offset="0" stopColor={aura} stopOpacity=".6"/><stop offset=".55" stopColor={aura} stopOpacity=".24"/><stop offset="1" stopColor={aura} stopOpacity="0"/></radialGradient>
    <radialGradient id={r + 'sk'} cx=".42" cy=".34" r=".78"><stop offset="0" stopColor="#FFFAF3"/><stop offset=".5" stopColor="#FFE9D4"/><stop offset=".85" stopColor="#F9D0AA"/><stop offset="1" stopColor="#F0BB90"/></radialGradient>
    <radialGradient id={r + 'gl'}><stop offset="0" stopColor="#fff" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
    <linearGradient id={r + 'ey'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22121D"/><stop offset=".6" stopColor="#3D2130"/><stop offset="1" stopColor="#6E3742"/></linearGradient>
    <radialGradient id={r + 'ck'}><stop offset="0" stopColor={CHF_CHEEK} stopOpacity=".95"/><stop offset="1" stopColor={CHF_CHEEK} stopOpacity="0"/></radialGradient>
    <linearGradient id={r + 'hr'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={CHF_HAIR[0]}/><stop offset="1" stopColor={CHF_HAIR[1]}/></linearGradient>
    <linearGradient id={r + 'ts'} x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stopColor="#5A2A10" stopOpacity="0"/><stop offset="1" stopColor="#5A2A10" stopOpacity=".16"/></linearGradient>
    <radialGradient id={r + 'wh'} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#FFFFFF"/><stop offset=".65" stopColor="#FCF7F1"/><stop offset="1" stopColor="#ECE0D3"/></radialGradient>
    <linearGradient id={r + 'sh'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A2654B"/><stop offset="1" stopColor="#6A3A2A"/></linearGradient>
    <linearGradient id={r + 'pt'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D9561A"/><stop offset=".35" stopColor="#FF9F5A"/><stop offset="1" stopColor="#CC4D16"/></linearGradient>
    <linearGradient id={r + 'wd'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8B07A"/><stop offset="1" stopColor="#B87444"/></linearGradient>
    <clipPath id={r + 'bc'}><path d={bodyD}/></clipPath>
    <clipPath id={r + 'hc'}><path d={headD}/></clipPath>
  </>
);

// ── face ──
const chfEye = (r, big, sad) => {
  const rx = big ? 12.5 : sad ? 10.8 : 11.5, ry = big ? 16 : sad ? 13.5 : 14.5;
  return (
    <>
      <ellipse rx={rx} ry={ry} fill={chfU(r, 'ey')}/>
      <ellipse cy={ry * .5} rx={rx * .6} ry={ry * .26} fill="#FF9F70" opacity=".5"/>
      <ellipse cx={rx * .3} cy={-ry * .38} rx={big ? 5.4 : sad ? 5.4 : 4.6} ry={big ? 5.8 : sad ? 5.8 : 5} fill="#fff"/>
      <circle cx={-rx * .36} cy={ry * .36} r={sad ? 2.6 : 2.1} fill="#fff" opacity=".92"/>
      {sad && <path d={`M${-rx * .7} ${ry * .62}Q0 ${ry * .95} ${rx * .7} ${ry * .62}`} stroke="#fff" strokeWidth="1.6" fill="none" opacity=".55" strokeLinecap="round"/>}
    </>
  );
};
const CHF_BROWS = {
  up:[['M-8 1Q0 -4 8 1', -1], ['M-8 1Q0 -4 8 1', -1]],
  high:[['M-8 1Q0 -5 8 1', -6], ['M-8 1Q0 -5 8 1', -6]],
  think:[['M-8 0Q0 -1.5 8 0', 2], ['M-8 2Q0 -6 8 -1', -4]],
  confused:[['M-8 2Q0 -6 8 0', -4], ['M-8 -1L8 3', 2]],
  sad:[['M-8 2Q0 1 8 -4', 0], ['M-8 -4Q0 1 8 2', 0]],
};
const chfEyes = (r, kind, pts, brows) => {
  const off = { look:[4,-5], look2:[-5,0], down:[0,4] }[kind] || [0,0];
  const one = (x, y, s, i) => {
    const k = kind === 'wink' ? (i === 0 ? 'happy' : 'open') : kind;
    const T = `translate(${x} ${y}) scale(${s} 1)`;
    if (k === 'happy') return <path key={i} transform={T} d="M-11 3Q0 -10 11 3" fill="none" stroke={CHF_INK} strokeWidth="4.4" strokeLinecap="round"/>;
    if (k === 'closed') return <g key={i} transform={T} fill="none" stroke={CHF_INK} strokeWidth="4" strokeLinecap="round"><path d="M-10.5 -2Q0 8 10.5 -2"/><path d={i ? 'M10.5 -2L13 -5' : 'M-10.5 -2L-13 -5'} strokeWidth="2.6"/></g>;
    return <g key={i} transform={T}>{chfEye(r, k === 'wide', k === 'sad')}</g>;
  };
  const B = brows && CHF_BROWS[brows];
  return (
    <g>
      {B && <g fill="none" stroke={CHF_INK} strokeWidth="3.2" strokeLinecap="round" opacity=".8">{pts.map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y - 26 + B[i][1]}) scale(${s} 1)`} d={B[i][0]}/>)}</g>}
      <g transform={`translate(${off[0]} ${off[1]})`}>
        <g className={kind === 'happy' || kind === 'closed' ? undefined : 'chf-blink'}>{pts.map(([x, y, s], i) => one(x, y, s, i))}</g>
      </g>
    </g>
  );
};

const chfMouth = (m, [mx, my], s = 1) => {
  const L = { fill:'none', stroke:CHF_INK, strokeWidth:3, strokeLinecap:'round', strokeLinejoin:'round' };
  const parts = {
    closed: <path d="M-6.5 -1.5Q0 4.5 6.5 -1.5" {...L}/>,
    small: <><path d="M-5.5 -2Q0 -3 5.5 -2Q5 6 0 6Q-5 6 -5.5 -2Z" fill={CHF_MOUTH}/><ellipse cy="4" rx="3" ry="1.6" fill={CHF_TONGUE}/></>,
    wide: <><ellipse cy="3" rx="8" ry="8.5" fill={CHF_MOUTH}/><ellipse cy="7.5" rx="5" ry="3" fill={CHF_TONGUE}/></>,
    smile: <><path d="M-11 -3Q0 -1 11 -3Q9.5 11 0 11Q-9.5 11 -11 -3Z" fill={CHF_MOUTH}/><path d="M-5.5 8Q0 4 5.5 8Q3 11 0 11Q-3 11 -5.5 8Z" fill={CHF_TONGUE}/></>,
    o: <><ellipse cy="2" rx="4.6" ry="5.6" fill={CHF_MOUTH}/><ellipse cy="4.6" rx="2.6" ry="1.6" fill={CHF_TONGUE}/></>,
    frown: <path d="M-6.5 3Q0 -2.5 6.5 3" {...L}/>,
    wavy: <path d="M-8 1Q-4 -2.5 0 1Q4 4.5 8 1" {...L}/>,
    hmm: <path d="M-3 1.5Q2 -1 7 .5" {...L}/>,
    tongue: <><ellipse cx="4.2" cy="3.4" rx="2.8" ry="2.8" fill={CHF_TONGUE}/><path d="M-6.5 -1.5Q0 4.5 6.5 -1.5" {...L}/></>,
    talk: <g className="chf-talk"><ellipse cy="3" rx="7.5" ry="7.5" fill={CHF_MOUTH}/><ellipse cy="7" rx="4.5" ry="2.6" fill={CHF_TONGUE}/></g>,
  };
  return <g transform={`translate(${mx} ${my}) scale(${s})`}>{parts[m] || parts.closed}</g>;
};

const chfCheeks = (r, list, op, rx = 13) => (
  <g opacity={op}>
    {list.map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={rx * .65} fill={chfU(r, 'ck')}/><g fill="#E0866A" opacity=".55"><circle cx={x - 4} cy={y - 1.5} r="1.1"/><circle cx={x + 1} cy={y + 1.5} r="1.1"/><circle cx={x + 5} cy={y - 1.5} r="1.1"/></g></g>)}
  </g>
);

const chfTuft = (r, dx = 0, hatOn = true) => (
  <g transform={`translate(${dx} 0)`}>
    <path d="M100 72C98 84 104 93 112 90C112 97 121 99 125 92C129 97 137 95 138 87C143 85 143 78 140 72Z" fill={chfU(r, 'hr')} stroke="#B4572A" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M107 81Q110 87 114 87M127 84Q130 88 133 87" stroke="#FFD2A8" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".7"/>
    {!hatOn && <path d="M117 57C110 42 126 34 132 44C126 41 121 47 124 57Z" fill={chfU(r, 'hr')} stroke="#B4572A" strokeWidth="1.2"/>}
  </g>
);

const chfSkin = (r, aura, hatOn) => (
  <g>
    <path d={CHF_HEAD_D} fill={chfU(r, 'sk')} stroke={CHF_LINE} strokeWidth="2"/>
    <g clipPath={chfU(r, 'hc')}><ellipse cx="120" cy="188" rx="82" ry="30" fill="#E39468" opacity=".16"/></g>
    <path d="M182 133.5A66 54 0 0 1 137 167" fill="none" stroke={aura} strokeWidth="3.4" strokeLinecap="round" opacity=".9"/>
    <path d="M58 104A66 54 0 0 1 84 70" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".6"/>
    <ellipse cx="90" cy="80" rx="24" ry="13" transform="rotate(-24 90 80)" fill={chfU(r, 'gl')}/>
    {chfTuft(r, 0, hatOn)}
    <ellipse cx="120" cy="139" rx="3.4" ry="2.4" fill="#EFA07C"/><circle cx="119" cy="138.2" r=".9" fill="#fff" opacity=".85"/>
  </g>
);

// ── wardrobe drawings ──
const chfHat = (k, r) => {
  const W = chfU(r, 'wh'), WL = '#E4D6C7';
  switch (k) {
    case 'toque': return (
      <g>
        <path d="M-44 8C-63 2-65-31-42-37C-44-61-14-68 0-53C14-68 44-61 42-37C65-31 63 2 44 8Z" fill={W} stroke={WL} strokeWidth="2"/>
        <path d="M-17 2Q-23-20-13-38M17 2Q23-20 13-38" stroke={WL} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <ellipse cx="-26" cy="-42" rx="9" ry="5" transform="rotate(-30 -26 -42)" fill="#fff"/>
        <path d="M-50 4Q0-4 50 4Q52 12 49 19Q0 27-49 19Q-52 12-50 4Z" fill={W} stroke={WL} strokeWidth="2"/>
        <path d="M-48 14Q0 22 48 14" stroke={CHF_ORANGE} strokeWidth="2.6" fill="none" strokeLinecap="round"/>
      </g>
    );
    case 'beret': return <g><path d="M-56 10C-62-24-22-38 6-34C42-32 64-12 58 10C38 18-38 18-56 10Z" fill="#2448B8" stroke="#183690" strokeWidth="2"/><path d="M-40-14Q-20-28 10-26" stroke="#5B7FE0" strokeWidth="3" fill="none" strokeLinecap="round"/><path d="M6-36Q8-44 14-44" stroke="#183690" strokeWidth="4" strokeLinecap="round" fill="none"/></g>;
    case 'bandana': return <g><path d="M-54 14C-50-26 50-26 54 14C30 2-30 2-54 14Z" fill="#E4572E" stroke="#B9401F" strokeWidth="2"/><path d="M-56 12C-30-2 30-2 56 12L54 24C30 12-30 12-54 24Z" fill="#E4572E" stroke="#B9401F" strokeWidth="2"/><path d="M50 12C66 6 80 18 78 36C68 26 60 24 52 24Z" fill="#D04A24"/><g fill="#FFF"><circle cx="-26" cy="-4" r="2.4"/><circle cx="0" cy="-10" r="2.4"/><circle cx="26" cy="-4" r="2.4"/><circle cx="-12" cy="-16" r="2"/><circle cx="14" cy="-17" r="2"/></g></g>;
    case 'cap': return <g><path d="M-50 12C-58-34 58-34 50 12Z" fill={W} stroke={WL} strokeWidth="2"/><path d="M-16 8Q-18-14-10-28M16 8Q18-14 10-28" stroke={WL} strokeWidth="2" fill="none"/><path d="M-51 6Q0-2 51 6L50 18Q0 26-50 18Z" fill="#1D2B4F"/></g>;
    case 'crown': return <g transform="rotate(-6)"><path d="M-40 10L-48-30L-22-10L0-40L22-10L48-30L40 10Z" fill="#FFC94A" stroke="#E0A526" strokeWidth="2" strokeLinejoin="round"/><path d="M-42 2Q0-6 42 2L40 14Q0 22-40 14Z" fill="#FFD96B" stroke="#E0A526" strokeWidth="1.6"/><circle cx="0" cy="-6" r="4.5" fill="#E5484D"/><circle cx="-24" cy="-4" r="3" fill="#5B8CFF"/><circle cx="24" cy="-4" r="3" fill="#3DD68C"/><circle cx="-30" cy="-20" r="2" fill="#fff" opacity=".7"/></g>;
    case 'party': return <g transform="rotate(8)"><path d="M-32 12L8-76L36 12Q2 20-32 12Z" fill="#FF7AA2" stroke="#E25585" strokeWidth="2" strokeLinejoin="round"/><path d="M-20-6L-4-14M-10-32L6-38M0-56L10-58" stroke="#FFF" strokeWidth="4" strokeLinecap="round" opacity=".85"/><circle cx="8" cy="-78" r="8" fill="#FFD166" stroke="#E8B23C" strokeWidth="1.6"/></g>;
    default: return null;
  }
};

const chfTop = (r, k, bodyD, side) => {
  if (!CHF_TOP[k]) return null;
  const [f, s] = CHF_TOP[k], ln = CHF_TOP_LINE[k];
  const bx = side ? 146 : 0;
  return (
    <g>
      <path d={bodyD} fill={f}/>
      <g clipPath={chfU(r, 'bc')}>
        {k === 'stripe' && <g fill={s}>{[164, 178, 192, 206, 220].map((y) => <rect key={y} x="40" y={side ? y - 8 : y} width="170" height="6" rx="3"/>)}</g>}
        {k === 'jacket' && (side
          ? <><path d="M150 150Q146 180 152 214" stroke={s} strokeWidth="1.6" fill="none"/><g fill={s}><circle cx="141" cy="176" r="2.4"/><circle cx="142" cy="192" r="2.4"/></g></>
          : <><path d="M131 168Q128 200 131 236" stroke={s} strokeWidth="1.6" fill="none"/><g fill={s}><circle cx="106" cy="190" r="2.6"/><circle cx="106" cy="205" r="2.6"/><circle cx="141" cy="190" r="2.6"/><circle cx="141" cy="205" r="2.6"/></g></>)}
        {k === 'blazer' && !side && <><path d="M100 164L120 200L140 164Z" fill={s}/><path d="M120 200V236" stroke={s} strokeWidth="1.6"/><circle cx="124" cy="212" r="2.4" fill="#FFD96B"/></>}
        {k === 'polo' && !side && <><path d="M104 166L120 178L136 166L134 176L120 184L106 176Z" fill={s}/><path d="M120 178V198" stroke={s} strokeWidth="1.6"/><circle cx="120" cy="190" r="1.8" fill="#fff"/></>}
        {k === 'blazer' && side && <path d={`M${bx - 4} 150L${bx + 8} 182L${bx + 18} 150Z`} fill={s}/>}
        <rect x="0" y="140" width="240" height="100" fill={chfU(r, 'ts')}/>
        {!side && <ellipse cx="120" cy="168" rx="46" ry="11" fill="#5A2A10" opacity=".1"/>}
      </g>
      <path d={bodyD} fill="none" stroke={ln} strokeWidth="2"/>
      {!side && <path d="M165 205A47 36 0 0 1 137 229" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".45"/>}
    </g>
  );
};

const chfApron = (r, k, side) => {
  if (!CHF_APRON[k]) return null;
  const [f, t] = CHF_APRON[k];
  if (side) return (
    <g clipPath={chfU(r, 'bc')}>
      <path d="M130 170Q150 168 164 176L166 206Q148 216 130 212Z" fill={f}/>
      <path d="M130 186Q150 184 166 190" stroke={t} strokeWidth="3.4" fill="none"/>
      {k !== 'bib' && <rect x="140" y="194" width="16" height="10" rx="3" fill={t} opacity=".55"/>}
    </g>
  );
  return (
    <g>
      <path d="M104 182L98 166M136 182L142 166" stroke={f} strokeWidth="4" strokeLinecap="round"/>
      <g clipPath={chfU(r, 'bc')}>
        <path d="M102 181Q120 178 138 181L140 195Q152 197 155 205L153 228Q120 240 87 228L85 205Q88 197 100 195Z" fill={f} stroke="rgba(90,42,16,.12)" strokeWidth="1.5"/>
        <path d="M84 197Q120 191 156 197" stroke={t} strokeWidth="3.6" fill="none"/>
        <rect x="109" y="207" width="22" height="13" rx="4" fill="none" stroke={t} strokeWidth="2" opacity=".85"/>
        {k !== 'bib' && <rect x="109" y="207" width="22" height="13" rx="4" fill={t} opacity=".4"/>}
      </g>
      <path d="M154 198Q164 196 166 204M154 198Q162 204 160 210" stroke={t} strokeWidth="2.6" fill="none" strokeLinecap="round"/>
    </g>
  );
};

// hand items are drawn upright in world orientation, origin at the hand centre
const chfHandItem = (k) => {
  switch (k) {
    case 'spoon': return <g><path d="M-3 9L8-34" stroke="#B87444" strokeWidth="5" strokeLinecap="round"/><ellipse cx="10.5" cy="-43" rx="7.5" ry="11" transform="rotate(14 10.5 -43)" fill="url(#__wd)" stroke="#A8673A" strokeWidth="1.6"/></g>;
    case 'whisk': return <g transform="rotate(26)"><path d="M0 9V-16" stroke="#B87444" strokeWidth="5.5" strokeLinecap="round"/><g fill="none" stroke="#B9C2D3" strokeWidth="2"><ellipse cy="-34" rx="8.5" ry="18"/><ellipse cy="-34" rx="3.6" ry="18"/></g><rect x="-3.5" y="-19" width="7" height="6" rx="2" fill="#9AA4B6"/></g>;
    case 'stir': return <g><path d="M8-12L-25 15" stroke="#B87444" strokeWidth="5" strokeLinecap="round"/><ellipse cx="-29" cy="18" rx="7" ry="5" fill="#C98854"/></g>;
    default: return window.CHF_EXTRA_ITEMS && window.CHF_EXTRA_ITEMS[k] ? window.CHF_EXTRA_ITEMS[k]() : null;
  }
};
const chfMitt = () => <g><rect x="-11" y="7" width="22" height="7" rx="3" fill="#FBE3C8"/><ellipse cx="0" cy="-1" rx="11" ry="12" fill="#FF8A65" stroke="#E06A48" strokeWidth="1.6"/><ellipse cx="-10" cy="-5" rx="5" ry="7" transform="rotate(-25 -10 -5)" fill="#FF8A65" stroke="#E06A48" strokeWidth="1.6"/><path d="M-4-3Q1 1 6-3" stroke="#E06A48" strokeWidth="1.6" fill="none"/></g>;

const chfArm = (r, side, [sx, sy], ang, topF, line, item, mitt, thumb) => (
  <g transform={`translate(${sx} ${sy})`}>
    <g className={'chf-arm chf-arm' + side} style={{ '--a': ang + 'deg' }}>
      <rect x="-8.5" y="-7" width="17" height="27" rx="8.5" fill={topF} stroke={line} strokeWidth="1.6"/>
      <g transform={`translate(0 24) rotate(${-ang})`}>
        {item}
        {mitt ? chfMitt() : <><circle r="8.6" fill={chfU(r, 'sk')} stroke={CHF_LINE} strokeWidth="1.6"/><circle cx="-2.6" cy="-2.8" r="2.4" fill="#fff" opacity=".6"/></>}
        {thumb && <rect x="-3.4" y="-17" width="6.8" height="12" rx="3.4" fill={chfU(r, 'sk')} stroke={CHF_LINE} strokeWidth="1.4"/>}
      </g>
    </g>
  </g>
);

const chfAccNeck = (k, [nx, ny]) => {
  if (k === 'bowtie') return <g><path d={`M${nx} ${ny}L${nx - 20} ${ny - 10}Q${nx - 24} ${ny} ${nx - 20} ${ny + 10}Z`} fill="#2F5BD6" stroke="#1B3C9A" strokeWidth="1.6" strokeLinejoin="round"/><path d={`M${nx} ${ny}L${nx + 20} ${ny - 10}Q${nx + 24} ${ny} ${nx + 20} ${ny + 10}Z`} fill="#2F5BD6" stroke="#1B3C9A" strokeWidth="1.6" strokeLinejoin="round"/><rect x={nx - 5} y={ny - 5.5} width="10" height="11" rx="3.5" fill="#1B3C9A"/></g>;
  if (k === 'scarf') return <g><path d={`M${nx - 44} ${ny - 14}Q${nx} ${ny + 12} ${nx + 44} ${ny - 14}L${nx + 46} ${ny - 2}Q${nx} ${ny + 26} ${nx - 46} ${ny - 2}Z`} fill="#E4572E" stroke="#B9401F" strokeWidth="1.6"/><path d={`M${nx + 12} ${ny + 4}L${nx + 22} ${ny + 38}L${nx + 38} ${ny + 32}L${nx + 28} ${ny}Z`} fill="#C94522"/><path d={`M${nx + 16} ${ny + 30}L${nx + 34} ${ny + 26}`} stroke="#FFB59A" strokeWidth="2"/></g>;
  return null;
};
const chfGlasses = (pts) => (
  <g fill="none" stroke={CHF_INK} strokeWidth="3" strokeLinecap="round">
    {pts.map(([x, y, s], i) => <ellipse key={i} cx={x} cy={y} rx={17 * s} ry="16" fill="rgba(255,255,255,.22)"/>)}
    {pts.length > 1 && <path d={`M${pts[0][0] + 17 * pts[0][2]} ${pts[0][1] - 3}Q${(pts[0][0] + pts[1][0]) / 2} ${pts[0][1] - 9} ${pts[1][0] - 17 * pts[1][2]} ${pts[1][1] - 3}`}/>}
  </g>
);

// ── state effects ──
const chfStar = (x, y, s, k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path className="chf-fx chf-spark" d="M0-11Q1.6-1.6 11 0Q1.6 1.6 0 11Q-1.6 1.6-11 0Q-1.6-1.6 0-11Z" fill="#FFC94A" stroke="#F2A81D" strokeWidth="1.2"/></g>;
const chfFxHead = (fx) => {
  if (fx === 'dots') return <g>{[[168, 50, 3.6], [181, 38, 4.6], [196, 25, 5.8]].map(([x, y, rr], i) => <circle key={i} className="chf-fx chf-dot" cx={x} cy={y} r={rr} fill={CHF_ORANGE} stroke="#fff" strokeWidth="1.6"/>)}</g>;
  if (fx === 'zzz') return <g>{[[168, 56, 1], [182, 38, 1.25], [198, 20, 1.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><g className="chf-fx chf-z"><path d="M-5-5H5L-5 5H5" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"/><path d="M-5-5H5L-5 5H5" fill="none" stroke="#8E7CC3" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/></g></g>)}</g>;
  if (fx === 'bang') return <g className="chf-fx chf-bang" stroke={CHF_ORANGE} strokeWidth="4" strokeLinecap="round"><path d="M180 52L190 40M188 64L202 58M170 44L173 31M60 52L50 40M52 64L38 58M70 44L67 31"/></g>;
  if (fx === 'q') return <g transform="translate(194 40)"><g className="chf-fx chf-q"><path d="M-7-8C-7-17 7-17 7-8C7-2 0-1 0 5" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"/><path d="M-7-8C-7-17 7-17 7-8C7-2 0-1 0 5" fill="none" stroke={CHF_ORANGE} strokeWidth="4.6" strokeLinecap="round"/><circle cy="13" r="4.4" fill="#fff"/><circle cy="13" r="2.8" fill={CHF_ORANGE}/></g></g>;
  if (fx === 'sweat') return <g transform="translate(180 92)"><g className="chf-fx chf-sweat"><path d="M0-10C4-4 7.5 0 7.5 4A7.5 7.5 0 0 1-7.5 4C-7.5 0-4-4 0-10Z" fill="#A8D8FF" stroke="#6FB2EC" strokeWidth="1.6"/><ellipse cx="-2.4" cy="3" rx="1.8" ry="2.8" fill="#fff" opacity=".8"/></g></g>;
  return null;
};
const chfFxWorld = (fx) => {
  if (fx === 'sparkle') return <g>{[[34, 70, 1], [206, 58, .8], [24, 160, .7], [214, 146, 1], [120, 2, .6]].map(([x, y, s], i) => chfStar(x, y, s, i))}</g>;
  if (fx === 'heart') return <g transform="translate(196 92) scale(1.5)"><g className="chf-fx chf-heart"><path d="M0 7C-11-1-13-8-8-12C-4.5-14.5-1.2-13 0-10C1.2-13 4.5-14.5 8-12C13-8 11-1 0 7Z" fill="#FF6B81" stroke="#E04A63" strokeWidth="1.2"/><ellipse cx="-5" cy="-7.5" rx="2" ry="1.3" fill="#fff" opacity=".8" transform="rotate(-30 -5 -7.5)"/></g></g>;
  return null;
};
const chfPotBack = () => <g><ellipse cx="120" cy="208" rx="37" ry="8" fill="#5A2E1E"/><ellipse cx="120" cy="209.5" rx="32" ry="5.6" fill="#FFB547"/><ellipse cx="112" cy="208.5" rx="8" ry="2" fill="#FFE0A0" opacity=".8"/></g>;
const chfPotFront = (r) => (
  <g>
    <g>{[104, 120, 136].map((x, i) => <path key={i} className="chf-fx chf-steam" d={`M${x} 200Q${x - 4} 194 ${x} 188Q${x + 4} 182 ${x} 176`} fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".85"/>)}</g>
    <ellipse cx="78" cy="214" rx="7" ry="4.5" fill="#B8481A"/><ellipse cx="162" cy="214" rx="7" ry="4.5" fill="#B8481A"/>
    <path d="M83 208Q83 232 96 237L144 237Q157 232 157 208A37 8 0 0 1 83 208Z" fill={chfU(r, 'pt')} stroke="#B8481A" strokeWidth="1.6"/>
    <path d="M83 208A37 8 0 0 0 157 208" stroke="#FFC08F" strokeWidth="2.6" fill="none"/>
    <path d="M96 216Q97 228 103 232" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".5"/>
  </g>
);

const chfId = () => 'c' + (React.useId ? React.useId() : Math.random().toString(36).slice(2)).replace(/[^a-zA-Z0-9]/g, '');

const ChefRig = ({ size = 160, mood = 'idle', mouth, eyes, outfit, label, style, still, frame = 'full' }) => {
  const r = chfId();
  const o = { ...CHF_DEFAULT, ...(outfit || {}) };
  const st = CHF_STATES[mood] ? mood : (CHF_ALIAS[mood] || 'idle');
  const S = CHF_STATES[st];
  const m = mouth || S.mouth, ek = eyes || S.eyes;
  const aura = CHF_AURA[o.aura];
  const [topF] = CHF_TOP[o.top] || CHF_TOP.jacket, tl = CHF_TOP_LINE[o.top] || CHF_TOP_LINE.jacket;
  const handAcc = ['spoon', 'whisk', 'mitt'].includes(o.acc);
  const rItem = S.prop ? chfHandItem(S.prop) : (handAcc && o.acc !== 'mitt' && !S.noItem ? chfHandItem(o.acc) : null);
  const rMitt = !S.prop && o.acc === 'mitt';
  const A = CHF_BUST;
  const vb = frame === 'bust' ? '12 -10 216 216' : '0 -36 240 276';
  const h = frame === 'bust' ? size : size * 276 / 240;
  const accId = r + '-acc';
  const arms = (
    <g id={r + '-arms'}>
      {chfArm(r, 'L', A.shoulders[0], S.a, topF, tl, null, false, S.thumb)}
      {chfArm(r, 'R', A.shoulders[1], S.b, topF, tl, rItem || rMitt ? <g id={handAcc && !S.prop ? accId : undefined}>{rItem}</g> : null, rMitt, false)}
    </g>
  );
  const head = (
    <g className="chf-head" style={{ '--t': (S.t || 0) + 'deg' }}>
      <g id={r + '-skin'}>{chfSkin(r, aura || '#FFD9B8', !!o.hat && o.hat !== 'none')}</g>
      <g id={r + '-cheeks'}>{chfCheeks(r, A.cheeks, S.cheek)}</g>
      <g id={r + '-eyes'}>{chfEyes(r, ek, A.eyes, S.brows)}</g>
      <g id={r + '-mouth'}>{chfMouth(m, A.mouth)}</g>
      <g transform="translate(120 58)"><g className="chf-hatw" style={{ '--h': (S.h || 0) + 'deg' }}><g id={r + '-hat'}>{chfHat(o.hat, r)}</g></g></g>
      {o.acc === 'glasses' && <g id={accId}>{chfGlasses(A.eyes)}</g>}
      {chfFxHead(S.fx)}
    </g>
  );
  return (
    <svg className={'chf chf-' + st + (still ? ' chf-still' : '')} width={size} height={h} viewBox={vb}
      role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : 'true'} style={{ display:'block', overflow:'visible', ...style }}>
      <defs>{chfDefs(r, aura || '#FFFFFF', CHF_HEAD_D, CHF_BODY_D)}<linearGradient id="__wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8B07A"/><stop offset="1" stopColor="#B87444"/></linearGradient></defs>
      {aura && <g id={r + '-aura'} className="chf-aura" style={{ opacity: S.aura != null ? S.aura : 1 }}><circle cx="120" cy="128" r="116" fill={chfU(r, 'au')}/></g>}
      <ellipse cx="120" cy="236" rx="54" ry="5.5" fill={CHF_INK} opacity=".12"/>
      <g className="chf-root"><g className="chf-sway">
        <g id={r + '-body'}>
          <ellipse cx="101" cy="231" rx="13.5" ry="7.5" fill={chfU(r, 'sh')}/><ellipse cx="139" cy="231" rx="13.5" ry="7.5" fill={chfU(r, 'sh')}/>
          <ellipse cx="97" cy="229" rx="4" ry="2" fill="#fff" opacity=".35"/><ellipse cx="135" cy="229" rx="4" ry="2" fill="#fff" opacity=".35"/>
          <path d={CHF_BODY_D} fill={chfU(r, 'sk')}/>
        </g>
        <g id={r + '-top'}>{chfTop(r, o.top, CHF_BODY_D, false)}</g>
        <g id={r + '-apron'}>{chfApron(r, o.apron, false)}</g>
        {(o.acc === 'bowtie' || o.acc === 'scarf') && <g id={accId}>{chfAccNeck(o.acc, A.neck)}</g>}
        {S.fx === 'pot' && chfPotBack()}
        {!S.front && arms}
        {S.fx === 'pot' && chfPotFront(r)}
        {head}
        {S.front && arms}
      </g></g>
      {chfFxWorld(S.fx)}
    </svg>
  );
};

const ChefSide = ({ size = 200, pose = 'idle', outfit, label, style }) => {
  const r = chfId();
  const o = { ...CHF_DEFAULT, ...(outfit || {}) };
  const P = CHF_POSES[pose] || CHF_POSES.idle;
  const hipB = [114, 206], hipF = [134, 206], sh = [122, 172];
  const fL = chfLimb(hipF, P.legF, 18), bL = chfLimb(hipB, P.legB, 18);
  const fA = chfLimb(sh, P.armF, 24), bA = chfLimb(sh, P.armB, 24);
  const [topF] = CHF_TOP[o.top] || CHF_TOP.jacket, tl = CHF_TOP_LINE[o.top] || CHF_TOP_LINE.jacket;
  const aura = CHF_AURA[o.aura];
  const eyes = [[142, 110, 1], [174, 108, .74]];
  const leg = (h0, p, back) => <g opacity={back ? .92 : 1}><line x1={h0[0]} y1={h0[1]} x2={p[0]} y2={p[1]} stroke={back ? '#3E3048' : '#4B3A56'} strokeWidth="14" strokeLinecap="round"/><ellipse cx={p[0] + 5} cy={p[1] + 3} rx="11" ry="6.5" fill={chfU(r, 'sh')}/></g>;
  const arm = (p, back, item) => <g>{!back && <line x1={sh[0]} y1={sh[1]} x2={p[0]} y2={p[1]} stroke={tl} strokeWidth="18.5" strokeLinecap="round"/>}<line x1={sh[0]} y1={sh[1]} x2={p[0]} y2={p[1]} stroke={back ? tl : topF} strokeWidth="15" strokeLinecap="round"/><g transform={`translate(${p[0]} ${p[1]})`}>{item}{o.acc === 'mitt' && !back ? chfMitt() : <circle r="8" fill={chfU(r, 'sk')} stroke={CHF_LINE} strokeWidth="1.6"/>}</g></g>;
  const handItem = ['spoon', 'whisk'].includes(o.acc) ? <g id={r + '-acc'} transform="rotate(72)">{chfHandItem(o.acc)}</g> : null;
  return (
    <svg className={'chf-side chf-pose-' + pose} width={size} height={size * 276 / 240} viewBox="0 -36 240 276"
      role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : 'true'} style={{ display:'block', overflow:'visible', ...style }}>
      <defs>{chfDefs(r, aura || '#FFFFFF', CHF_SHEAD_D, CHF_SBODY_D)}<linearGradient id="__wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8B07A"/><stop offset="1" stopColor="#B87444"/></linearGradient></defs>
      {aura && <g id={r + '-aura'}><circle cx="128" cy="120" r="112" fill={chfU(r, 'au')}/></g>}
      <ellipse cx="124" cy="234" rx={P.dy < -8 ? 30 : 44} ry="5.5" fill={CHF_INK} opacity={P.dy < -8 ? 0.07 : 0.12}/>
      <g transform={`translate(0 ${P.dy}) rotate(${P.lean || 0} 124 214)`}>
        <g id={r + '-legs'}>{leg(hipB, bL, true)}{leg(hipF, fL)}</g>
        <g id={r + '-arms-back'}>{arm(bA, true)}</g>
        <g className="chf-root">
          <g id={r + '-body'}><path d={CHF_SBODY_D} fill={chfU(r, 'sk')}/></g>
          <g id={r + '-top'}>{chfTop(r, o.top, CHF_SBODY_D, true)}</g>
          <g id={r + '-apron'}>{chfApron(r, o.apron, true)}</g>
          {(o.acc === 'bowtie' || o.acc === 'scarf') && <g id={r + '-acc'} transform="translate(134 160) scale(.8) translate(-120 -184)">{chfAccNeck(o.acc, [120, 184])}</g>}
          <g id={r + '-arms-front'}>{arm(fA, false, handItem)}</g>
          <g id={r + '-skin'}>
            <path d={CHF_SHEAD_D} fill={chfU(r, 'sk')} stroke={CHF_LINE} strokeWidth="2"/>
            <g clipPath={chfU(r, 'hc')}><ellipse cx="124" cy="172" rx="76" ry="28" fill="#E39468" opacity=".16"/></g>
            <path d="M186 124A58 48 0 0 1 150 154" fill="none" stroke={aura || '#FFD9B8'} strokeWidth="3.2" strokeLinecap="round" opacity=".9"/>
            <ellipse cx="104" cy="74" rx="20" ry="11" transform="rotate(-24 104 74)" fill={chfU(r, 'gl')}/>
            <g transform="translate(134 60) scale(.86) translate(-120 -68)">{chfTuft(r, 6, !!o.hat && o.hat !== 'none')}</g>
            <ellipse cx="190" cy="120" rx="3.6" ry="2.8" fill="#EFA07C"/>
          </g>
          <g id={r + '-cheeks'}>{chfCheeks(r, [[132, 130]], 0.65, 11)}{chfCheeks(r, [[184, 127]], 0.5, 6)}</g>
          <g id={r + '-eyes'}>{chfEyes(r, P.eyes, eyes)}</g>
          <g id={r + '-mouth'}>{chfMouth(P.mouth, [164, 134], .92)}</g>
          <g id={r + '-hat'} transform="translate(130 56) scale(.88)">{chfHat(o.hat, r)}</g>
          {o.acc === 'glasses' && <g id={r + '-acc'}>{chfGlasses(eyes.map(([x, y, s]) => [x, y, s * .9]))}</g>}
        </g>
      </g>
    </svg>
  );
};

const chefLoad = () => { try { return { ...CHF_DEFAULT, ...JSON.parse(localStorage.getItem('recipely_chef_outfit') || '{}') }; } catch (e) { return { ...CHF_DEFAULT }; } };
const chefSave = (o) => { try { localStorage.setItem('recipely_chef_outfit', JSON.stringify(o)); } catch (e) {} };
const CHF_MOOD_MAP = { idle:'idle', connecting:'idle', listening:'listening', thinking:'thinking', speaking:'speaking', talking:'speaking', happy:'happy' };
const ChefMascotRig = ({ size = 44, mood = 'idle' }) => <ChefRig size={size} frame="bust" mood={CHF_MOOD_MAP[mood] || mood || 'idle'} outfit={chefLoad()}/>;

Object.assign(window, { ChefRig, ChefSide, ChefMascotRig, CHF_DEFAULT, CHF_AURA, CHF_TOP, CHF_APRON, CHF_POSES, CHF_STATES, CHEF_STATE_LIST, CHEF_CATALOG, CHF_HEAD_D, CHF_BODY_D, chfHeadD, chfBodyD, chfHat, chefLoad, chefSave });
