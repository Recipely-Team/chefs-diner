// Chef's Diner · UI screens. Cream cards, apricot primary, Lilita One for display, Baloo 2 for UI text.
const DN_C = { ink:'#3A2430', sub:'#5C3A4A', muted:'#8A6070', card:'#FFF8EF', line:'#EBCDAE', tile:'#FFF1E2' };
const DnDim = ({ children, align = 'center' }) => <div style={{ position:'absolute', inset:0, background:'rgba(58,36,48,.52)', display:'flex', alignItems:align, justifyContent:'center', padding:'0 18px', zIndex:20 }}>{children}</div>;
const DnRibbon = ({ children, color = '#FF8A3D', edge = '#C8561A' }) => <div style={{ position:'relative', display:'flex', justifyContent:'center', marginTop:-30 }}>
  <div style={{ background:`linear-gradient(${color}, ${edge})`, clipPath:'polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%)', padding:'9px 34px 10px', fontFamily:DN_DISP, fontSize:20, color:'#fff', textShadow:`0 2px 0 ${edge}`, letterSpacing:.4, whiteSpace:'nowrap' }}>{children}</div></div>;
const DnCard = ({ children, ribbon, w = 340, pad = '22px 20px 20px', style }) => <div style={{ width:w, maxWidth:'100%', background:DN_C.card, borderRadius:32, border:`3px solid ${DN_C.line}`, boxShadow:'0 6px 0 #E2C2A2, 0 24px 50px rgba(40,16,30,.4)', padding:pad, position:'relative', ...style }}>
  {ribbon && <DnRibbon>{ribbon}</DnRibbon>}{children}</div>;
const DnBtn = ({ children, kind = 'primary', icon, style }) => {
  const p = kind === 'primary';
  return <div style={{ height:56, borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', gap:8, fontFamily:DN_DISP, fontSize:22, letterSpacing:.3,
    background: p ? 'linear-gradient(#FFA45E,#FF8A3D)' : 'linear-gradient(#FFFDF9,#FFF1E2)', color: p ? '#fff' : DN_C.sub, textShadow: p ? '0 2px 0 #C8561A' : 'none',
    border: p ? '2px solid #E86E22' : `2px solid ${DN_C.line}`, boxShadow: p ? '0 5px 0 #C8561A, 0 10px 18px rgba(217,98,28,.3)' : '0 4px 0 #E2C2A2', ...style }}>{icon && <DinerIcon name={icon} size={28}/>}{children}</div>;
};
const DnClose = ({ style }) => <div style={{ position:'absolute', top:-14, right:-12, width:44, height:44, borderRadius:22, ...DN_PILL, display:'flex', alignItems:'center', justifyContent:'center', ...style }}><DinerIcon name="close" size={24}/></div>;
const DnT = { h:{ fontFamily:DN_DISP, fontSize:28, color:DN_C.ink, margin:0, lineHeight:1.05, textAlign:'center' }, p:{ fontFamily:DN_UI, fontWeight:600, fontSize:15, lineHeight:1.35, color:DN_C.sub, margin:0, textAlign:'center', textWrap:'pretty' }, lbl:{ fontFamily:DN_UI, fontWeight:800, fontSize:12, letterSpacing:.6, textTransform:'uppercase', color:DN_C.muted } };

const DinerWelcomeBack = () => <DnDim><DnCard ribbon="While you were away">
  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12, marginTop:6 }}>
    <div style={{ width:132, height:132, borderRadius:66, background:'radial-gradient(circle at 40% 35%,#FFE0C7,#FFB47A)', display:'flex', alignItems:'flex-end', justifyContent:'center', overflow:'hidden', border:'4px solid #fff', boxShadow:'0 4px 0 #EBCDAE' }}><ChefDiner pose="cheering" size={118} style={{ marginBottom:-10 }}/></div>
    <p style={DnT.p}>4 h 12 min. Your diner stayed open.</p>
    <div style={{ display:'flex', alignItems:'center', gap:8 }}><DinerIcon name="coin" size={46}/><span style={{ fontFamily:DN_DISP, fontSize:46, color:DN_C.ink, lineHeight:1 }}>+1,240</span></div>
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, width:'100%' }}>
      {[['guests', '38', 'guests served'], ['heart', '+6', 'friendship']].map(([ic, n, l]) => <div key={l} style={{ background:DN_C.tile, borderRadius:18, padding:'10px 12px', display:'flex', alignItems:'center', gap:8 }}><DinerIcon name={ic} size={30}/><div><div style={{ fontFamily:DN_DISP, fontSize:20, color:DN_C.ink, lineHeight:1 }}>{n}</div><div style={{ fontFamily:DN_UI, fontWeight:700, fontSize:12.5, color:DN_C.muted }}>{l}</div></div></div>)}
    </div>
    <div style={{ width:'100%', display:'flex', alignItems:'center', gap:10, background:'#fff', borderRadius:18, padding:'6px 12px 6px 6px', border:`2px dashed ${DN_C.line}` }}>
      <div style={{ width:46, height:46, borderRadius:23, background:'#FFE0C7', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}><GuestChar id="clem" pose="happy" size={44} noFx still/></div>
      <span style={{ fontFamily:DN_UI, fontWeight:700, fontSize:14, color:DN_C.sub, lineHeight:1.25 }}>Clem left you a sticker for the wall.</span></div>
    <DnBtn style={{ width:'100%', marginTop:4 }}>Collect</DnBtn>
    <span style={{ fontFamily:DN_UI, fontWeight:600, fontSize:12.5, color:DN_C.muted }}>The diner earns for up to 8 hours while you’re away.</span>
  </div></DnCard></DnDim>;

const DinerSpecialCard = () => { const r = (window.MOCK_RECIPES || [])[0] || { name:'Margherita Pizza', image:'', prepTimeMinutes:20, cookTimeMinutes:15 };
  return <DnDim><DnCard ribbon="Today’s special"><DnClose/>
    <div style={{ display:'flex', flexDirection:'column', gap:14, marginTop:8 }}>
      <div style={{ position:'relative', height:176, borderRadius:22, background:`url(${r.image}) center/cover #F2D9BE`, border:'4px solid #fff', boxShadow:'0 4px 0 #EBCDAE' }}>
        <div style={{ position:'absolute', left:10, top:10, display:'flex', alignItems:'center', gap:6, padding:'4px 10px 4px 6px', borderRadius:999, background:'#1D4ED8', color:'#fff', fontFamily:DN_UI, fontWeight:800, fontSize:12.5 }}><span style={{ width:18, height:18, borderRadius:9, background:'#fff', color:'#1D4ED8', fontFamily:DN_DISP, fontSize:12, display:'flex', alignItems:'center', justifyContent:'center' }}>R</span>A real Recipely recipe</div>
        <div style={{ position:'absolute', right:-14, bottom:-20 }}><DinerDish id="pizza" size={84}/></div>
      </div>
      <div><h2 style={{ ...DnT.h, textAlign:'left' }}>{r.name}</h2><div style={{ ...DnT.p, textAlign:'left', fontSize:14, marginTop:4 }}>{r.prepTimeMinutes + r.cookTimeMinutes} min in your kitchen · 3 taps in the diner</div></div>
      <div style={{ display:'flex', gap:6 }}>{['Knead', 'Top', 'Bake'].map((s, i) => <div key={s} style={{ flex:1, display:'flex', alignItems:'center', gap:6, background:DN_C.tile, borderRadius:14, padding:'8px 8px' }}><span style={{ width:22, height:22, borderRadius:11, background:'#FF8A3D', color:'#fff', fontFamily:DN_DISP, fontSize:13, display:'flex', alignItems:'center', justifyContent:'center' }}>{i + 1}</span><span style={{ fontFamily:DN_UI, fontWeight:800, fontSize:13.5, color:DN_C.sub }}>{s}</span></div>)}</div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16 }}><span style={{ display:'flex', alignItems:'center', gap:4, fontFamily:DN_DISP, fontSize:20, color:DN_C.ink }}><DinerIcon name="coin" size={28}/>+300</span><span style={{ display:'flex', alignItems:'center', gap:4, fontFamily:DN_DISP, fontSize:20, color:DN_C.ink }}><DinerIcon name="crown" size={26}/>VIP visit</span></div>
      <DnBtn icon="pot">Cook it</DnBtn>
      <span style={{ fontFamily:DN_UI, fontWeight:700, fontSize:13.5, color:'#1D4ED8', textAlign:'center' }}>Open the full recipe in Recipely</span>
    </div></DnCard></DnDim>; };

const DnSheetHead = ({ title, sub, right }) => <div style={{ display:'flex', alignItems:'center', gap:10, padding:'0 4px' }}>
  <div style={{ width:44, height:44, borderRadius:22, ...DN_PILL, display:'flex', alignItems:'center', justifyContent:'center', flex:'none' }}><DinerIcon name="close" size={22}/></div>
  <div style={{ flex:1, minWidth:0 }}><h2 style={{ ...DnT.h, textAlign:'left', fontSize:26 }}>{title}</h2>{sub && <div style={{ fontFamily:DN_UI, fontWeight:700, fontSize:13, color:DN_C.muted }}>{sub}</div>}</div>{right}</div>;
const DnTabs = ({ items, on = 0 }) => <div style={{ display:'flex', gap:6, padding:4, borderRadius:999, background:'#F2DCC4' }}>{items.map((t, i) => <span key={t} style={{ flex:1, textAlign:'center', padding:'8px 0', borderRadius:999, fontFamily:DN_UI, fontWeight:800, fontSize:13.5, color: i === on ? '#fff' : DN_C.sub, background: i === on ? 'linear-gradient(#FFA45E,#FF8A3D)' : 'transparent', boxShadow: i === on ? '0 2px 0 #C8561A' : 'none' }}>{t}</span>)}</div>;
const dnStars = (n) => <div style={{ display:'flex', gap:1 }}>{[0, 1, 2].map((i) => <DinerIcon key={i} name="star" size={15} style={{ filter: i < n ? undefined : 'grayscale(1) opacity(.35)' }}/>)}</div>;

const DN_BOOK = [['pancakes', 3], ['pasta', 3], ['soup', 2], ['salad', 2], ['burger', 1], ['pizza', 1], ['tacos', 1], ['curry', 0, 13], ['ramen', 0, 14], ['sushi', 0, 16], ['cake', 0, 18], ['smoothie', 0, 20]];
const DinerRecipeBook = () => <div style={{ position:'absolute', inset:0, zIndex:20, background:'linear-gradient(#FFF8EF,#FFF1E2)', padding:'62px 16px 0', display:'flex', flexDirection:'column', gap:14 }}>
  <DnSheetHead title="Recipe Book" sub="7 of 36 cooked" right={<div style={{ width:84, height:10, borderRadius:5, background:'#F2DCC4', overflow:'hidden' }}><div style={{ width:'20%', height:'100%', background:'#3E9C76' }}></div></div>}/>
  <DnTabs items={['All', 'Breakfast', 'Mains', 'Sweets']}/>
  <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
    {DN_BOOK.map(([id, st, lv]) => { const name = (DINER_DISHES.find((d) => d[0] === id) || [])[1]; const lock = !!lv;
      return <div key={id} style={{ position:'relative', borderRadius:22, background: lock ? '#F2E6DA' : '#fff', border:`2px solid ${lock ? '#E6D2BE' : DN_C.line}`, boxShadow: lock ? 'none' : '0 3px 0 #EBCDAE', padding:'8px 6px 10px', display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
        <DinerDish id={id} size={74} locked={lock}/>
        <span style={{ fontFamily:DN_UI, fontWeight:800, fontSize:13.5, color: lock ? DN_C.muted : DN_C.ink }}>{lock ? '???' : name}</span>
        {lock ? <span style={{ display:'flex', alignItems:'center', gap:3, fontFamily:DN_UI, fontWeight:800, fontSize:12, color:DN_C.muted }}><DinerIcon name="lock" size={15}/>Level {lv}</span> : dnStars(st)}
      </div>; })}
  </div>
</div>;

const DN_SHOP = [['monstera', 320, 'owned'], ['lemontree', 450, 'pick'], ['herbbox', 180], ['vase', 120], ['cakestand', 260], ['breadshelf', 380]];
const DinerDecorShop = () => <div style={{ position:'absolute', left:0, right:0, bottom:0, height:520, zIndex:20, background:'linear-gradient(#FFF8EF,#FFF1E2)', borderRadius:'34px 34px 0 0', boxShadow:'0 -10px 30px rgba(40,16,30,.3)', padding:'12px 16px 0', display:'flex', flexDirection:'column', gap:12 }}>
  <div style={{ width:44, height:5, borderRadius:3, background:'#E2C2A2', alignSelf:'center' }}></div>
  <DnSheetHead title="Decor" right={<div style={{ ...DN_PILL, borderRadius:999, height:36, display:'flex', alignItems:'center', gap:4, padding:'0 12px 0 3px', fontFamily:DN_DISP, fontSize:18, color:DN_C.ink }}><DinerIcon name="coin" size={28}/>12,480</div>}/>
  <DnTabs items={['Plants', 'Lights', 'Walls', 'Tables']}/>
  <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
    {DN_SHOP.map(([id, price, st]) => { const name = (DINER_DECOR.find((d) => d[0] === id) || [])[1];
      return <div key={id} style={{ position:'relative', borderRadius:22, background:'#fff', border:`3px solid ${st === 'pick' ? '#FF8A3D' : DN_C.line}`, boxShadow: st === 'pick' ? '0 3px 0 #D9621C' : '0 3px 0 #EBCDAE', padding:'8px 6px 8px', display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
        <div style={{ width:'100%', height:72, borderRadius:16, background:'radial-gradient(circle at 50% 60%,#FFF1E2,#FFE0C7)', display:'flex', alignItems:'center', justifyContent:'center' }}><DinerDecor id={id} size={66}/></div>
        <span style={{ fontFamily:DN_UI, fontWeight:800, fontSize:13, color:DN_C.ink, textAlign:'center', lineHeight:1.1 }}>{name}</span>
        {st === 'owned' ? <span style={{ display:'flex', alignItems:'center', gap:3, fontFamily:DN_UI, fontWeight:800, fontSize:12.5, color:'#2A8E68' }}><DinerIcon name="check" size={16}/>Placed</span>
          : <span style={{ display:'flex', alignItems:'center', gap:2, fontFamily:DN_DISP, fontSize:16, color:DN_C.ink }}><DinerIcon name="coin" size={18}/>{price}</span>}
      </div>; })}
  </div>
  <DnBtn icon="decor" style={{ marginTop:2 }}>Place lemon tree · 450</DnBtn>
</div>;

const DinerGuestProfile = ({ id = 'clem' }) => { const g = DINER_GUESTS.find((x) => x.id === id); const fav = DINER_DISHES.find((d) => d[0] === g.fav);
  return <DnDim><DnCard pad="0 0 20px" style={{ overflow:'visible' }}><DnClose style={{ zIndex:2 }}/>
    <div style={{ height:200, borderRadius:'29px 29px 0 0', background:`radial-gradient(circle at 50% 70%, ${g.c[0]}, ${g.c[1]})`, display:'flex', alignItems:'flex-end', justifyContent:'center', overflow:'hidden', position:'relative' }}>
      <svg width="340" height="200" viewBox="0 0 340 200" style={{ position:'absolute', inset:0, opacity:.25 }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d={`M170 230L${170 + Math.cos(i * Math.PI / 6) * 400} ${230 + Math.sin(i * Math.PI / 6) * 400}L${170 + Math.cos(i * Math.PI / 6 + .18) * 400} ${230 + Math.sin(i * Math.PI / 6 + .18) * 400}Z`} fill="#fff"/>)}</svg>
      <GuestChar id={id} pose="happy" size={150} style={{ marginBottom:-6, position:'relative' }}/></div>
    <div style={{ padding:'14px 20px 0', display:'flex', flexDirection:'column', alignItems:'center', gap:10 }}>
      <h2 style={DnT.h}>{g.name}</h2><p style={DnT.p}>{g.line}</p>
      <div style={{ display:'flex', gap:4 }}>{[0, 1, 2, 3, 4].map((i) => <DinerIcon key={i} name="heart" size={28} style={{ filter: i < 3 ? undefined : 'grayscale(1) opacity(.3)' }}/>)}</div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, width:'100%' }}>
        <div style={{ background:DN_C.tile, borderRadius:18, padding:'8px 10px', display:'flex', alignItems:'center', gap:6 }}><DinerDish id={g.fav} size={40}/><div><div style={DnT.lbl}>Favourite</div><div style={{ fontFamily:DN_DISP, fontSize:17, color:DN_C.ink }}>{fav[1]}</div></div></div>
        <div style={{ background:DN_C.tile, borderRadius:18, padding:'8px 10px', display:'flex', alignItems:'center', gap:6 }}><DinerIcon name="guests" size={34}/><div><div style={DnT.lbl}>Visits</div><div style={{ fontFamily:DN_DISP, fontSize:17, color:DN_C.ink }}>24</div></div></div>
      </div>
      <div style={{ fontFamily:DN_UI, fontWeight:700, fontSize:13.5, color:DN_C.muted, textAlign:'center' }}>At 4 hearts {g.name} brings a gift for your diner.</div>
    </div></DnCard></DnDim>; };

const DinerLevelUp = ({ level = 13 }) => <div style={{ position:'absolute', inset:0, zIndex:20, background:'radial-gradient(circle at 50% 36%, #FFB47A 0%, #E86E22 45%, #5C2840 100%)', overflow:'hidden', display:'flex', flexDirection:'column', alignItems:'center', paddingTop:96 }}>
  <div className="dn-rays" style={{ position:'absolute', left:'50%', top:'34%', width:900, height:900, marginLeft:-450, marginTop:-450, background:'repeating-conic-gradient(from 0deg, rgba(255,240,210,.22) 0 10deg, rgba(255,240,210,0) 10deg 20deg)', borderRadius:'50%' }}></div>
  {[[40, 140, 1], [330, 120, .8], [60, 420, .7], [320, 400, 1.1], [190, 70, .6]].map(([x, y, s], i) => <svg key={i} className="dn-twinkle" width={30 * s} height={30 * s} viewBox="-12 -12 24 24" style={{ position:'absolute', left:x, top:y, animationDelay: i * -.4 + 's' }}><path d="M0-11Q1.6-1.6 11 0Q1.6 1.6 0 11Q-1.6 1.6-11 0Q-1.6-1.6 0-11Z" fill="#FFE49A"/></svg>)}
  <div style={{ position:'relative', fontFamily:DN_DISP, fontSize:26, color:'#FFF1E2', letterSpacing:2, textShadow:'0 2px 0 #8A3A10' }}>LEVEL UP</div>
  <div style={{ position:'relative', fontFamily:DN_DISP, fontSize:120, lineHeight:1, color:'#fff', WebkitTextStroke:'6px #8A3A10', paintOrder:'stroke fill', textShadow:'0 8px 0 #8A3A10' }}>{level}</div>
  <div style={{ position:'relative', marginTop:-6 }}><ChefDiner pose="cheering" size={210}/></div>
  <div style={{ position:'relative', width:340, marginTop:6, background:'rgba(255,248,239,.96)', borderRadius:28, border:`3px solid ${DN_C.line}`, boxShadow:'0 6px 0 #E2C2A2', padding:'14px 14px 16px', display:'flex', flexDirection:'column', gap:10 }}>
    <div style={{ ...DnT.lbl, textAlign:'center' }}>New in your diner</div>
    <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
      {[['dish', 'ramen', 'Ramen'], ['decor', 'record', 'Record player'], ['guest', 'nori', 'Nori visits']].map(([k, id, l]) => <div key={id} style={{ background:'#fff', borderRadius:18, padding:'6px 4px 8px', display:'flex', flexDirection:'column', alignItems:'center', gap:2, border:`2px solid ${DN_C.line}` }}>
        <div style={{ height:60, display:'flex', alignItems:'center' }}>{k === 'dish' ? <DinerDish id={id} size={58}/> : k === 'decor' ? <DinerDecor id={id} size={58}/> : <GuestChar id={id} pose="happy" size={48} noFx still/>}</div>
        <span style={{ fontFamily:DN_UI, fontWeight:800, fontSize:12.5, color:DN_C.ink, textAlign:'center', lineHeight:1.1 }}>{l}</span></div>)}
    </div>
    <DnBtn>Yay, continue</DnBtn>
  </div>
</div>;

const DN_UI_CSS = `.dn-rays{animation:dnSpin 40s linear infinite}@keyframes dnSpin{to{transform:rotate(360deg)}}.dn-twinkle{animation:dnTw 1.8s ease-in-out infinite}@keyframes dnTw{0%,100%{transform:scale(.6);opacity:.5}50%{transform:scale(1.1);opacity:1}}@media (prefers-reduced-motion:reduce){.dn-rays,.dn-twinkle{animation:none}}`;
(() => { if (document.getElementById('dn-ui-css')) return; const s = document.createElement('style'); s.id = 'dn-ui-css'; s.textContent = DN_UI_CSS; document.head.appendChild(s); })();

Object.assign(window, { DinerWelcomeBack, DinerSpecialCard, DinerRecipeBook, DinerDecorShop, DinerGuestProfile, DinerLevelUp, DnCard, DnBtn, DnDim, DnRibbon, DnT, DN_C });
