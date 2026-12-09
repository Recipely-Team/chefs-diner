// Chef's Diner · main scene (390×844 portrait), HUD and phone frame.
const DN_PILL = { background:'linear-gradient(#FFFDF9,#FFF1E2)', border:'2px solid #EBCDAE', boxShadow:'0 3px 0 #E2C2A2, 0 8px 18px rgba(92,40,64,.18)' };
const DN_DISP = DINER.font.display, DN_UI = DINER.font.ui;

const DinerRoom = ({ night }) => {
  const u = dnUid('rm');
  const sky = night ? [['0', '#1E1A44'], ['1', '#4A3F7A']] : [['0', '#9ED3FF'], ['.75', '#DDF0FF'], ['1', '#FFE9C7']];
  return <svg width="390" height="844" viewBox="0 0 390 844" style={{ position:'absolute', inset:0, display:'block' }} aria-hidden="true">
    <defs>
      {dnGrad(u + 'wl', [[0, DINER.wall.top], [1, DINER.wall.bottom]])}
      <pattern id={u + 'wp'} width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 5L16 13L13 21L10 13Z" fill={DINER.wall.pattern} opacity=".55"/><circle cx="0" cy="0" r="2" fill={DINER.wall.pattern} opacity=".6"/><circle cx="26" cy="26" r="2" fill={DINER.wall.pattern} opacity=".6"/></pattern>
      {dnGrad(u + 'wn', [[0, '#B6D3A8'], [1, '#93B98A']])}
      <pattern id={u + 'fl'} width="52" height="26" patternUnits="userSpaceOnUse"><rect width="52" height="26" fill={DINER.floor.light}/><path d="M26 0L52 13L26 26L0 13Z" fill={DINER.floor.dark}/><path d="M26 0L52 13L26 26L0 13Z" fill="none" stroke={DINER.floor.grout} strokeWidth=".8"/></pattern>
      {dnGrad(u + 'ao', [[0, 'rgba(92,40,64,.26)'], [1, 'rgba(92,40,64,0)']])}
      {dnGrad(u + 'fd', [[0, 'rgba(255,236,210,0)'], [1, 'rgba(120,60,70,.18)']])}
      <linearGradient id={u + 'sk'} x1="0" y1="0" x2="0" y2="1">{sky.map(([o, c]) => <stop key={o} offset={o} stopColor={c}/>)}</linearGradient>
      {dnGrad(u + 'wd', [[0, '#E7B27E'], [1, '#B87444']])}
      {dnGrad(u + 'mt', [[0, '#A8E3C8'], [1, '#6EC4A0']])}
      {dnGrad(u + 'cp', [[0, '#FFB47A'], [1, '#D9621C']], 1, 0)}
      <radialGradient id={u + 'pool'} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFE2B0" stopOpacity=".7"/><stop offset="1" stopColor="#FFE2B0" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="390" height="320" fill={`url(#${u}wl)`}/><rect width="390" height="228" fill={`url(#${u}wp)`}/>
    <rect y="230" width="390" height="88" fill={`url(#${u}wn)`}/>
    {[20, 80, 140, 200, 260, 320].map((x) => <rect key={x} x={x} y="244" width="50" height="62" rx="4" fill="none" stroke="#7FA672" strokeWidth="1.6" opacity=".7"/>)}
    <rect y="224" width="390" height="9" fill="#FFF8EF" stroke="#D9B08C" strokeWidth="1.4"/>
    <rect y="312" width="390" height="10" fill={`url(#${u}wd)`}/>
    <rect y="320" width="390" height="524" fill={`url(#${u}fl)`}/>
    <rect y="320" width="390" height="524" fill={`url(#${u}fd)`}/>
    <rect y="320" width="390" height="46" fill={`url(#${u}ao)`}/>
    {[[92, 560, 120], [262, 548, 110], [100, 712, 120], [290, 708, 110]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * .42} fill={`url(#${u}pool)`}/>)}
    {/* window */}
    <path d="M214 214V152A43 43 0 0 1 300 152V214Z" fill={`url(#${u}sk)`}/>
    {night ? <g><circle cx="276" cy="146" r="9" fill="#FFF1C2"/><circle cx="272" cy="143" r="9" fill="#2E2858" opacity=".0"/>{[[230, 140], [248, 128], [290, 176], [236, 170]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.4" fill="#fff"/>)}</g>
      : <g><circle cx="282" cy="140" r="14" fill="#FFF6D6" opacity=".9"/><path d="M214 200C226 184 240 190 248 182C258 172 272 178 280 186C290 180 300 188 300 196V214H214Z" fill="#9BD08A"/><path d="M214 206C230 198 250 204 264 198C280 194 292 200 300 204V214H214Z" fill="#7CBF6A"/></g>}
    <path d="M214 214V152A43 43 0 0 1 300 152V214Z" fill="none" stroke="#FFF8EF" strokeWidth="7"/><path d="M214 214V152A43 43 0 0 1 300 152V214Z" fill="none" stroke="#C9A383" strokeWidth="1.6"/>
    <path d="M257 110V214M214 166H300" stroke="#FFF8EF" strokeWidth="4.4"/>
    <rect x="206" y="212" width="102" height="9" rx="4" fill="#FFF8EF" stroke="#C9A383" strokeWidth="1.6"/>
    {/* door */}
    <path d="M314 318V206Q314 176 345 176Q376 176 376 206V318Z" fill={`url(#${u}mt)`} stroke="#2F8A66" strokeWidth="2.4"/>
    <path d="M324 254V210Q324 188 345 188Q366 188 366 210V254Z" fill={`url(#${u}sk)`} stroke="#2F8A66" strokeWidth="2"/>
    <path d="M330 246L340 196" stroke="#fff" strokeWidth="4" opacity=".5" strokeLinecap="round"/>
    <rect x="324" y="266" width="42" height="40" rx="5" fill="none" stroke="#2F8A66" strokeWidth="1.6" opacity=".6"/>
    <circle cx="368" cy="276" r="4" fill="#FFC94A" stroke="#C77A12" strokeWidth="1.4"/>
    <path d="M334 226L345 214L356 226" stroke="#5C3A4A" strokeWidth="1.2" fill="none"/>
    <rect x="326" y="224" width="38" height="18" rx="5" fill="#FF8A3D" stroke="#B8501A" strokeWidth="1.6"/><text x="345" y="237.5" textAnchor="middle" fontFamily={DN_DISP} fontSize="11.5" fill="#fff">{night ? 'CLOSED' : 'OPEN'}</text>
    <ellipse cx="345" cy="330" rx="34" ry="7" fill="#FF8A3D" opacity=".85"/><ellipse cx="345" cy="329" rx="27" ry="4.6" fill="none" stroke="#FFE0C7" strokeWidth="1.6" strokeDasharray="3 3"/>
    {/* hood */}
    <path d="M164 92V150" stroke="#B8501A" strokeWidth="10"/><path d="M164 92V150" stroke="#FFB47A" strokeWidth="3" transform="translate(-2 0)"/>
    <path d="M136 196L148 150H180L192 196Z" fill={`url(#${u}cp)`} stroke="#8A3A10" strokeWidth="2" strokeLinejoin="round"/><rect x="132" y="192" width="64" height="8" rx="3" fill="#D9621C" stroke="#8A3A10" strokeWidth="1.8"/>
    <path d="M152 158L144 190" stroke="#FFE0C7" strokeWidth="2.4" strokeLinecap="round" opacity=".6"/>
  </svg>;
};

const DinerCounter = () => { const u = dnUid('ct'); return <svg width="306" height="82" viewBox="0 0 306 82" style={{ position:'absolute', left:-4, top:364, display:'block', overflow:'visible' }} aria-hidden="true">
  <defs>{dnGrad(u + 'w', [[0, '#EFC08E'], [1, '#C98854']])}{dnGrad(u + 'm', [[0, '#A8E3C8'], [1, '#5DB592']])}</defs>
  <ellipse cx="153" cy="80" rx="160" ry="8" fill={DN_SH} opacity=".2"/>
  <rect x="0" y="22" width="302" height="56" rx="0" fill={`url(#${u}m)`} stroke="#2F8A66" strokeWidth="2.2"/>
  {[18, 54, 90, 126, 162, 198, 234, 270].map((x) => <rect key={x} x={x} y="34" width="24" height="36" rx="5" fill="#9EDBC0" stroke="#3E9C76" strokeWidth="1.4"/>)}
  <rect x="-2" y="2" width="306" height="24" rx="8" fill={`url(#${u}w)`} stroke="#8E5030" strokeWidth="2.2"/>
  <rect x="-2" y="18" width="306" height="8" rx="4" fill="#B87444" stroke="#8E5030" strokeWidth="1.6"/>
  <path d="M10 7H120" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".5"/>
</svg>; };

const TableSpot = ({ x, y, set, guest, pose, dish, coins, vip }) => {
  const gs = 106, gh = gs * 190 / 160, gb = y - 9, gd = guest ? DINER_GUESTS.find((g) => g.id === guest) : null;
  const headTop = gd ? gb - gd.h * gs / 160 - (gd.top === 'cap' ? 22 : gd.top === 'stem' ? 14 : 4) : y - 60;
  return <>
    <div style={{ position:'absolute', left:x - 35, top:y - 70 }}><DinerChair set={set} size={70}/></div>
    {guest && <div style={{ position:'absolute', left:x - gs / 2, top:gb - gh * 166 / 190 }}><GuestChar id={guest} pose={pose} size={gs}/></div>}
    <div style={{ position:'absolute', left:x - 56, top:y - 33 }}><DinerTable set={set} size={112}/></div>
    {dish && <div style={{ position:'absolute', left:x - 14, top:y - 30 }}><DinerDish id={dish} size={46}/></div>}
    {coins && <><div style={{ position:'absolute', left:x - 22, top:y - 34, display:'flex' }}>{[0, 1, 2].map((i) => <DinerIcon key={i} name="coin" size={24} style={{ marginLeft: i ? -12 : 0, marginTop: i === 1 ? -6 : 0 }}/>)}</div>
      <div className="dn-float" style={{ position:'absolute', left:x - 36, top:y - 88, ...DN_PILL, borderRadius:999, padding:'3px 12px 3px 4px', display:'flex', alignItems:'center', gap:4, fontFamily:DN_DISP, fontSize:19, color:'#5C3A4A' }}><DinerIcon name="coin" size={26}/>+{coins}</div></>}
    {vip && <div style={{ position:'absolute', left:x - 62, top:headTop - 16, display:'flex', alignItems:'center', gap:3, padding:'2px 9px 2px 4px', borderRadius:999, background:'linear-gradient(#FFE49A,#FFC94A)', border:'2px solid #C77A12', boxShadow:'0 3px 0 #C77A12', fontFamily:DN_DISP, fontSize:13, color:'#6B3A0C', letterSpacing:.5 }}><DinerIcon name="crown" size={18}/>VIP</div>}
  </>;
};

const DN_SPOTS = [
  { x:92, y:520, set:'cozy', guest:'olive', pose:'wait' },
  { x:262, y:508, set:'retro', guest:'brioche', pose:'wait', vip:true },
  { x:100, y:672, set:'garden', guest:'clem', pose:'happy', dish:'pancakes' },
  { x:288, y:668, set:'cozy', coins:120 },
];

const DinerTopBar = ({ level = 12, coins = '12,480', xp = .68 }) => <div style={{ position:'absolute', left:14, right:14, top:56, display:'flex', alignItems:'center', gap:10 }}>
  <div style={{ position:'relative', width:52, height:52, flex:'none' }}>
    <svg width="52" height="52" viewBox="0 0 52 52" style={{ position:'absolute', inset:0 }}><circle cx="26" cy="26" r="23" fill="#FFF8EF" stroke="#EBCDAE" strokeWidth="2"/><circle cx="26" cy="26" r="21" fill="none" stroke="#F2DCC4" strokeWidth="4"/><circle cx="26" cy="26" r="21" fill="none" stroke="#3E9C76" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${xp * 132} 200`} transform="rotate(-90 26 26)"/></svg>
    <div style={{ position:'absolute', inset:8, borderRadius:'50%', background:'radial-gradient(circle at 35% 30%,#FFC08A,#FF8A3D 60%,#D9621C)', boxShadow:'inset 0 -3px 0 rgba(138,58,16,.35)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:DN_DISP, fontSize:19, color:'#fff', textShadow:'0 2px 0 #B8501A' }}>{level}</div>
  </div>
  <div style={{ ...DN_PILL, borderRadius:999, height:42, display:'flex', alignItems:'center', gap:6, padding:'0 5px 0 4px', marginLeft:'auto', marginRight:'auto' }}>
    <DinerIcon name="coin" size={32}/><span style={{ fontFamily:DN_DISP, fontSize:21, color:'#3A2430', minWidth:70, textAlign:'center' }}>{coins}</span>
    <span style={{ width:30, height:30, borderRadius:15, background:'linear-gradient(#FFA45E,#FF8A3D)', boxShadow:'0 2px 0 #D9621C', display:'flex', alignItems:'center', justifyContent:'center' }}><DinerIcon name="plus" size={22}/></span>
  </div>
  <div style={{ ...DN_PILL, width:46, height:46, borderRadius:23, display:'flex', alignItems:'center', justifyContent:'center', flex:'none' }}><DinerIcon name="gear" size={28}/></div>
</div>;

const DN_ACTIONS = [['book', 'Recipes'], ['decor', 'Decor'], ['pot', 'Special'], ['guests', 'Guests'], ['hat', 'Chef']];
const DinerActionBar = ({ active, badge = 'guests' }) => <div style={{ position:'absolute', left:12, right:12, bottom:24, height:76, borderRadius:30, ...DN_PILL, display:'grid', gridTemplateColumns:'repeat(5,1fr)', alignItems:'end', padding:'0 6px 9px' }}>
  {DN_ACTIONS.map(([ic, l]) => ic === 'pot'
    ? <div key={ic} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3, marginTop:-30 }}>
        <div style={{ width:74, height:74, borderRadius:37, background:'radial-gradient(circle at 35% 28%,#FFC08A,#FF8A3D 55%,#E86E22)', border:'4px solid #FFF8EF', boxShadow:'0 4px 0 #C8561A, 0 10px 20px rgba(217,98,28,.35)', display:'flex', alignItems:'center', justifyContent:'center' }}><DinerIcon name="pot" size={44}/></div>
        <span style={{ fontFamily:DN_DISP, fontSize:14, color:'#B8501A', letterSpacing:.3 }}>{(window.dnTl ?? ((x) => x))(l)}</span></div>
    : <div key={ic} style={{ position:'relative', display:'flex', flexDirection:'column', alignItems:'center', gap:2, minHeight:44, justifyContent:'flex-end' }}>
        <DinerIcon name={ic} size={34}/><span style={{ fontFamily:DN_UI, fontWeight:800, fontSize:12.5, color: active === ic ? '#D9621C' : '#5C3A4A', lineHeight:1 }}>{(window.dnTl ?? ((x) => x))(l)}</span>
        {badge === ic && <span style={{ position:'absolute', top:-2, right:'calc(50% - 22px)', minWidth:18, height:18, borderRadius:9, background:'#FF6B81', border:'2px solid #fff', fontFamily:DN_DISP, fontSize:11, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>1</span>}
      </div>)}
</div>;

const DinerLight = ({ night }) => { const u = dnUid('lt'); return <svg width="390" height="844" viewBox="0 0 390 844" style={{ position:'absolute', inset:0, pointerEvents:'none' }} aria-hidden="true">
  <defs>
    <linearGradient id={u + 'bm'} x1=".7" y1="0" x2=".3" y2="1"><stop offset="0" stopColor="#FFF6E0" stopOpacity=".55"/><stop offset="1" stopColor="#FFF6E0" stopOpacity="0"/></linearGradient>
    <radialGradient id={u + 'vg'} cx=".5" cy=".46" r=".75"><stop offset=".55" stopColor="#5C2840" stopOpacity="0"/><stop offset="1" stopColor="#5C2840" stopOpacity=".32"/></radialGradient>
    <radialGradient id={u + 'gw'} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFC27A" stopOpacity=".55"/><stop offset="1" stopColor="#FFC27A" stopOpacity="0"/></radialGradient>
  </defs>
  {!night && <path d="M216 214H298L232 640L70 600Z" fill={`url(#${u}bm)`} opacity=".5"/>}
  {night && <rect width="390" height="844" fill="#2A2350" opacity=".42"/>}
  {night && [[164, 210, 120], [92, 520, 110], [262, 508, 100], [100, 672, 110]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * .7} fill={`url(#${u}gw)`}/>)}
  <rect width="390" height="844" fill={`url(#${u}vg)`}/>
</svg>; };

const DinerScene = ({ night, chefPose = 'cooking', spots = DN_SPOTS, arriving = 'pepper', hud = true, outfit, still, children }) => <div className={still ? 'dn-still' : undefined} style={{ position:'absolute', inset:0, overflow:'hidden', background:'#F6DCC0' }}>
  <DinerRoom night={night}/>
  <div style={{ position:'absolute', left:22, top:118 }}><DinerDecor id="clock" size={46}/></div>
  <div style={{ position:'absolute', left:72, top:124 }}><DinerDecor id="chalkboard" size={70}/></div>
  <div style={{ position:'absolute', left:0, right:0, top:86 }}><svg width="390" height="40" viewBox="0 0 390 40" style={{ display:'block', overflow:'visible' }}><path d="M0 8Q98 40 196 14Q294 40 390 8" stroke="#5C3A4A" strokeWidth="1.6" fill="none"/>{[[24, 18, '#FFC94A'], [62, 26, '#FF8A3D'], [100, 27, '#7FCFAE'], [140, 22, '#FF6B81'], [176, 16, '#FFC94A'], [216, 17, '#FF8A3D'], [256, 24, '#7FCFAE'], [296, 26, '#FF6B81'], [336, 22, '#FFC94A'], [372, 13, '#FF8A3D']].map(([x, y, c], i) => <g key={i}><circle cx={x} cy={y + 7} r={night ? 13 : 9} fill={c} opacity={night ? .4 : .22}/><ellipse cx={x} cy={y + 6} rx="3.6" ry="4.8" fill={c} stroke="#fff" strokeWidth="1"/></g>)}</svg></div>
  <div style={{ position:'absolute', left:-6, top:206 }}><DinerStation id="fridge" size={96}/></div>
  <div style={{ position:'absolute', left:58, top:224 }}><DinerStation id="oven" size={82}/></div>
  <div style={{ position:'absolute', left:126, top:216 }}><DinerStation id="stove" size={88}/></div>
  <div style={{ position:'absolute', left:214, top:224 }}><DinerStation id="sink" size={82}/></div>
  <div style={{ position:'absolute', left:104, top:226 }}><ChefDiner pose={chefPose} size={132} outfit={outfit}/></div>
  <DinerCounter/>
  <div style={{ position:'absolute', left:22, top:340 }}><DinerDish id="cloche" size={40}/></div>
  <div style={{ position:'absolute', left:232, top:346 }}><DinerDecor id="vase" size={40}/></div>
  {chefPose === 'cooking' && <div className="dn-float" style={{ position:'absolute', left:220, top:240, ...DN_PILL, borderRadius:16, padding:'3px 8px 3px 3px', display:'flex', alignItems:'center', gap:4 }}>
    <svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="#FFF1E2" stroke="#F2DCC4" strokeWidth="4"/><circle cx="15" cy="15" r="12" fill="none" stroke="#FF8A3D" strokeWidth="4" strokeLinecap="round" strokeDasharray="52 100" transform="rotate(-90 15 15)"/></svg><DinerDish id="pasta" size={26}/></div>}
  <div style={{ position:'absolute', left:-12, top:420 }}><DinerDecor id="monstera" size={64}/></div>
  {arriving && <div style={{ position:'absolute', left:318, top:362 }}><GuestChar id={arriving} pose="arrive" size={70}/></div>}
  {spots.map((s, i) => <TableSpot key={i} {...s}/>)}
  <div style={{ position:'absolute', right:-10, top:596 }}><DinerDecor id="lemontree" size={70}/></div>
  <DinerLight night={night}/>
  {hud && <><DinerTopBar/><DinerActionBar/></>}
  {children}
</div>;

const GamePhone = ({ children, scale = 1, label }) => <div style={{ width:410 * scale, height:864 * scale, flex:'none' }}>
  <div style={{ width:410, height:864, transform:`scale(${scale})`, transformOrigin:'0 0', borderRadius:64, background:'#1A1418', padding:10, boxShadow:'0 30px 70px rgba(0,0,0,.45), inset 0 0 0 1.5px #3A2E34' }}>
    <div style={{ position:'relative', width:390, height:844, borderRadius:54, overflow:'hidden', background:'#F6DCC0' }} aria-label={label}>
      {children}
      <div style={{ position:'absolute', left:'50%', top:11, width:122, height:35, marginLeft:-61, borderRadius:20, background:'#000', zIndex:50 }}></div>
      <div style={{ position:'absolute', left:34, top:16, fontFamily:'-apple-system,system-ui,sans-serif', fontWeight:600, fontSize:16, color:'#3A2430', zIndex:50 }}>9:41</div>
      <div style={{ position:'absolute', right:30, top:18, display:'flex', gap:5, alignItems:'center', zIndex:50 }}><span style={{ width:17, height:11, borderRadius:2, background:'#3A2430', opacity:.85 }}></span><span style={{ width:25, height:12, borderRadius:4, border:'1.5px solid #3A2430', padding:1.5, display:'flex' }}><span style={{ flex:1, background:'#3A2430', borderRadius:2 }}></span></span></div>
      <div style={{ position:'absolute', left:'50%', bottom:8, width:134, height:5, marginLeft:-67, borderRadius:3, background:'#3A2430', opacity:.85, zIndex:50 }}></div>
    </div>
  </div>
</div>;

const DN_SCENE_CSS = `.dn-still *{animation:none!important}.dn-float{animation:dnFloat 2.4s ease-in-out infinite}@keyframes dnFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@media (prefers-reduced-motion:reduce){.dn-float{animation:none}}`;
(() => { if (document.getElementById('dn-scene-css')) return; const s = document.createElement('style'); s.id = 'dn-scene-css'; s.textContent = DN_SCENE_CSS; document.head.appendChild(s); })();

Object.assign(window, { DinerScene, DinerRoom, DinerTopBar, DinerActionBar, DinerLight, GamePhone, TableSpot, DN_SPOTS, DN_PILL, DN_DISP, DN_UI });
