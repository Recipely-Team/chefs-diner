// Chef's Diner · characters. ChefDiner wraps the shared Şef rig (direction B, Mochi chef) with two game states.
// GuestChar draws the 8 original guests from one parametric rig. viewBox 0 0 160 190, feet on y 166.
window.CHF_EXTRA_ITEMS = Object.assign(window.CHF_EXTRA_ITEMS || {}, {
  dinerTray: () => <g transform="translate(-68 -52)"><DinerDish id="pancakes" size={72}/></g>,
  dinerServe: () => <g transform="translate(-20 -62)"><DinerDish id="cloche" size={70}/></g>,
});
Object.assign(window.CHF_STATES, {
  dinerCarry: { eyes:'open', mouth:'smile', a:-26, b:26, prop:'dinerTray', front:true, cheek:.75 },
  dinerServe: { eyes:'happy', mouth:'smile', a:34, b:-120, t:-5, h:-3, prop:'dinerServe', front:true, cheek:.9 },
});
const DINER_CHEF_POSES = [['idle','Idle','idle'],['cooking','Cooking','working'],['serving','Serving','dinerServe'],['carrying','Carrying a plate','dinerCarry'],['cheering','Cheering','happy'],['sleeping','Sleeping','sleeping']];
const DN_CHEF_MAP = Object.fromEntries(DINER_CHEF_POSES.map(([k, , m]) => [k, m]));
const ChefDiner = ({ pose = 'idle', size = 120, outfit, still, style }) =>
  <ChefRig size={size} mood={DN_CHEF_MAP[pose] || pose} outfit={outfit || (window.chefLoad ? chefLoad() : undefined)} still={still} style={style} label={'Şef · ' + pose}/>;

const DINER_GUESTS = [
  { id:'olive', name:'Olive', line:'Retired librarian. Reads a chapter between courses and tips in bookmarks.', fav:'pasta', c:['#DDEB9A','#9DB54E','#62792A'], ink:'#4A5E1E', w:44, h:92, tw:26, top:'pimento', acc:'glasses', eyes:'round', cheek:'#F2A27E', unlock:1 },
  { id:'pepper', name:'Pepper', line:'Speed-walker on her lunch break. Wants it hot and wants it now.', fav:'tacos', c:['#FF9A7E','#EC4A32','#A82418'], ink:'#8A1E12', w:34, h:112, tw:12, top:'stem', acc:'band', eyes:'round', cheek:'#FFC2A8', unlock:1 },
  { id:'moss', name:'Moss', line:'Shy forager. Orders soup, says thank you twice, leaves an acorn.', fav:'soup', c:['#FFF8EC','#F1DEC2','#CFAE86'], ink:'#9E7C54', w:30, h:76, tw:26, top:'cap', acc:'satchel', eyes:'sleepy', cheek:'#F7B49A', faceK:.4, unlock:3 },
  { id:'clem', name:'Clem', line:'Seven and three-quarters. Collects a sticker from every visit.', fav:'pancakes', c:['#FFCB8A','#FF9A3D','#E0681A'], ink:'#B8501A', w:40, h:80, tw:28, top:'leaf', acc:'sticker', eyes:'big', cheek:'#FF7A6A', unlock:2 },
  { id:'brioche', name:'Sir Brioche', line:'Food critic with a monocle. One good review fills the diner.', fav:'ramen', c:['#FFE2B0','#EBAA58','#B8702E'], ink:'#8E5024', w:50, h:84, tw:46, top:'score', acc:'monocle', eyes:'critic', cheek:'#F59A72', vip:true, unlock:8 },
  { id:'nori', name:'Nori', line:'Surfs at dawn, eats at nine, always orders today’s special.', fav:'curry', c:['#FFFFFF','#F6F1E8','#DCD1C0'], ink:'#9C8E7A', w:46, h:96, tw:8, top:'sesame', acc:'nori', eyes:'big', cheek:'#FFB3A6', faceK:.6, unlock:5 },
  { id:'plum', name:'Auntie Plum', line:'Brings the whole family on Sundays and tips like a grandmother.', fav:'cake', c:['#D2B0EE','#9262C6','#5E3290'], ink:'#4A2470', w:50, h:88, tw:30, top:'plumleaf', acc:'pearls', eyes:'lash', cheek:'#F59AC0', unlock:6 },
  { id:'mallow', name:'Mallow', line:'Easily flustered, very sweet. Always asks for the window seat.', fav:'smoothie', c:['#FFFFFF','#FFE6EC','#F5BCCB'], ink:'#D3839A', w:40, h:86, tw:40, top:'toast', acc:'scarf', eyes:'round', cheek:'#FF8FA8', unlock:4 },
];
const DINER_GUEST_POSES = [['arrive','Arriving'],['wait','Waiting · thinking'],['happy','Happy']];
const DN_INK = '#3A2430';
const gstBodyD = (w, h, tw, B) => { const T = B - h; return `M80 ${B}C${80 + w * .7} ${B} ${80 + w} ${B - h * .2} ${80 + w} ${B - h * .48}C${80 + w} ${B - h * .8} ${80 + tw} ${T} 80 ${T}C${80 - tw} ${T} ${80 - w} ${B - h * .8} ${80 - w} ${B - h * .48}C${80 - w} ${B - h * .2} ${80 - w * .7} ${B} 80 ${B}Z`; };

const gstEye = (x, y, g, pose, k) => {
  if (pose === 'happy') return <path key={k} d={`M${x - 6} ${y + 1.5}Q${x} ${y - 7} ${x + 6} ${y + 1.5}`} stroke={DN_INK} strokeWidth="3.4" strokeLinecap="round" fill="none"/>;
  const big = g.eyes === 'big', cr = g.eyes === 'critic';
  const rx = cr ? 3.8 : big ? 6.2 : 5.2, ry = cr ? 4.4 : big ? 7.6 : 6.6;
  const lx = pose === 'wait' ? 1.4 : 0, ly = pose === 'wait' ? -1.4 : 0;
  return <g key={k}>
    <g className="gst-blink"><ellipse cx={x + lx} cy={y + ly} rx={rx} ry={ry} fill={DN_INK}/>
      <circle cx={x + lx - rx * .3} cy={y + ly - ry * .36} r={rx * .42} fill="#fff"/><circle cx={x + lx + rx * .34} cy={y + ly + ry * .3} r={rx * .18} fill="#fff" opacity=".9"/></g>
    {g.eyes === 'sleepy' && <path d={`M${x - rx - 1.6} ${y - 1}Q${x} ${y - ry - 3} ${x + rx + 1.6} ${y - 1}L${x + rx + 1.6} ${y - ry - 4}H${x - rx - 1.6}Z`} fill={g.c[1]} stroke={g.ink} strokeWidth="1.4"/>}
    {g.eyes === 'lash' && <path d={`M${x + (k ? 1 : -1) * (rx - .5)} ${y - ry + 2}l${(k ? 1 : -1) * 4} -3.4`} stroke={DN_INK} strokeWidth="2" strokeLinecap="round"/>}
  </g>;
};
const gstMouth = (y, pose, g) => {
  if (pose === 'happy') return <g transform={`translate(80 ${y})`}><path d="M-7.5-1.5Q0-.5 7.5-1.5Q6.5 9 0 9Q-6.5 9-7.5-1.5Z" fill="#7C2D3B" stroke={DN_INK} strokeWidth="1.4" strokeLinejoin="round"/><ellipse cx="0" cy="5.6" rx="4" ry="2.6" fill="#FF8E8E"/></g>;
  if (pose === 'wait') return <path d={`M75.5 ${y + 1}Q78 ${y - 1.2} 80 ${y + 1}T84.5 ${y + 1}`} stroke={DN_INK} strokeWidth="2.4" strokeLinecap="round" fill="none"/>;
  return <path d={`M74.5 ${y}Q80 ${y + 5} 85.5 ${y}`} stroke={DN_INK} strokeWidth="2.6" strokeLinecap="round" fill="none"/>;
};
const gstArm = (x, y, a, g, u, k) => <g key={k} transform={`translate(${x} ${y})`}><g className={'gst-arm gst-arm' + k} style={{ transform:`rotate(${a}deg)` }}>
  <rect x="-6.5" y="-4" width="13" height="25" rx="6.5" fill={`url(#${u}b)`} stroke={g.ink} strokeWidth="2.2"/>
  <circle cx="-1.6" cy="15" r="2" fill="#fff" opacity=".45"/></g></g>;

const gstTopper = (g, T, u) => {
  const { w } = g;
  switch (g.top) {
    case 'pimento': return <g><ellipse cx="80" cy={T + 9} rx="12" ry="5.4" fill="#5E7A2A"/><ellipse cx="80" cy={T + 9.4} rx="9" ry="3.8" fill="#E2452F"/><ellipse cx="77" cy={T + 8.2} rx="3" ry="1.2" fill="#fff" opacity=".6"/></g>;
    case 'stem': return <g><path d={`M80 ${T + 4}C80 ${T - 10} 86 ${T - 19} 97 ${T - 19}`} stroke="#3E8A3A" strokeWidth="7" strokeLinecap="round" fill="none"/><path d={`M80 ${T + 2}C80 ${T - 8} 85 ${T - 15} 94 ${T - 16}`} stroke="#8FD86A" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".8"/>
      <path d={`M60 ${T + 10}Q70 ${T - 2} 80 ${T + 3}Q90 ${T - 2} 100 ${T + 10}Q90 ${T + 7} 80 ${T + 12}Q70 ${T + 7} 60 ${T + 10}Z`} fill="#5DB04A" stroke="#2E7A3E" strokeWidth="1.8" strokeLinejoin="round"/></g>;
    case 'cap': { const R = w + 28, y0 = T + 16; return <g>
      <ellipse cx="80" cy={y0 + 2} rx={R - 6} ry="8" fill="#E2C49A" stroke="#9E7C54" strokeWidth="1.8"/>
      {[-24, -12, 0, 12, 24].map((d) => <path key={d} d={`M${80 + d} ${y0 - 2}L${80 + d * 1.2} ${y0 + 7}`} stroke="#C7A27A" strokeWidth="1.4"/>)}
      <path d={`M${80 - R} ${y0}C${80 - R} ${T - 34} ${80 + R} ${T - 34} ${80 + R} ${y0}C${80 + R - 14} ${y0 + 7} ${80 - R + 14} ${y0 + 7} ${80 - R} ${y0}Z`} fill={`url(#${u}cap)`} stroke="#8A3218" strokeWidth="2.4" strokeLinejoin="round"/>
      {[[-30, -2, 6], [-6, -16, 7.5], [22, -6, 5.5], [38, 6, 4], [-42, 9, 3.6], [6, 4, 3.4]].map(([x, y, r], i) => <ellipse key={i} cx={80 + x} cy={T + y} rx={r} ry={r * .8} fill="#FFF4E2" stroke="#E8CFAE" strokeWidth="1"/>)}
      <path d={`M${80 - R + 12} ${T - 2}C${80 - R + 18} ${T - 18} ${80 - 20} ${T - 26} ${80 - 6} ${T - 26}`} stroke="#fff" strokeWidth="3.6" strokeLinecap="round" fill="none" opacity=".55"/></g>; }
    case 'leaf': return <g><rect x="77.5" y={T - 9} width="5" height="11" rx="2.5" fill="#8E5030"/>{dnLeaf(80, T - 4, -150, 1.5, '#5DB04A', '#2E7A3E')}{dnLeaf(81, T - 5, -30, 1.25, '#7CCB5A', '#2E7A3E')}</g>;
    case 'score': return <g>{[-20, 0, 20].map((d) => <path key={d} d={`M${80 + d - 9} ${T + 16}Q${80 + d} ${T + 4} ${80 + d + 9} ${T + 8}`} stroke="#FFF1D2" strokeWidth="5.6" strokeLinecap="round" fill="none"/>)}{[-20, 0, 20].map((d) => <path key={'s' + d} d={`M${80 + d - 9} ${T + 16}Q${80 + d} ${T + 4} ${80 + d + 9} ${T + 8}`} stroke="#D9A05C" strokeWidth="1.4" strokeLinecap="round" fill="none" transform="translate(1 2.6)"/>)}</g>;
    case 'sesame': return <g>{[[-6, 12, 20], [5, 9, -20], [-1, 18, 70], [9, 17, 10]].map(([x, y, r], i) => <ellipse key={i} cx={80 + x} cy={T + y} rx="2.2" ry="1.1" fill="#3A2430" transform={`rotate(${r} ${80 + x} ${T + y})`}/>)}</g>;
    case 'plumleaf': return <g><path d={`M80 ${T + 6}Q79 ${T - 4} 84 ${T - 10}`} stroke="#6B4A2A" strokeWidth="4" strokeLinecap="round" fill="none"/>{dnLeaf(83, T - 8, -20, 1.6, '#7CCB5A', '#2E7A3E')}</g>;
    default: return null;
  }
};
const gstAccBack = (g, B) => g.acc === 'satchel' ? <path d={`M${80 - g.w + 6} ${B - g.h * .72}L${80 + g.w + 2} ${B - 20}`} stroke="#8E5030" strokeWidth="4.5" strokeLinecap="round"/> : null;
const gstAccFront = (g, B, F, ex, u) => {
  const { w } = g;
  switch (g.acc) {
    case 'glasses': return <g fill="rgba(255,255,255,.22)" stroke="#5C3A4A" strokeWidth="2.6">{[-ex, ex].map((d) => <circle key={d} cx={80 + d} cy={F} r="9.6"/>)}<path d={`M${80 - ex + 9.6} ${F - 2}Q80 ${F - 6} ${80 + ex - 9.6} ${F - 2}`} fill="none"/></g>;
    case 'satchel': return <g><rect x={80 + w - 14} y={B - 30} width="22" height="17" rx="5" fill="#C98854" stroke="#8E5030" strokeWidth="2"/><path d={`M${80 + w - 14} ${B - 24}H${80 + w + 8}`} stroke="#8E5030" strokeWidth="1.6"/><circle cx={80 + w - 3} cy={B - 22} r="2" fill="#FFC94A"/></g>;
    case 'sticker': return <path d="M93 136l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z" fill="#FFE49A" stroke="#E39A1B" strokeWidth="1.6" strokeLinejoin="round" transform="rotate(14 93 143)"/>;
    case 'monocle': return <g><circle cx={80 + ex} cy={F} r="8.6" fill="rgba(255,255,255,.25)" stroke="#E3A92A" strokeWidth="2.6"/><path d={`M${80 + ex + 7} ${F + 5}Q${80 + w - 2} ${F + 22} ${80 + w - 8} ${F + 36}`} stroke="#E3A92A" strokeWidth="1.6" fill="none"/>
      <path d={`M${80 - ex - 6} ${F - 10}L${80 - ex + 5} ${F - 12}M${80 + ex - 5} ${F - 15}L${80 + ex + 6} ${F - 11}`} stroke={DN_INK} strokeWidth="2.6" strokeLinecap="round"/>
      <g transform={`translate(80 ${B - 16})`}><path d="M0 0L-14-7Q-17 0-14 7Z" fill="#7A4A9E" stroke="#4A2470" strokeWidth="1.6" strokeLinejoin="round"/><path d="M0 0L14-7Q17 0 14 7Z" fill="#7A4A9E" stroke="#4A2470" strokeWidth="1.6" strokeLinejoin="round"/><rect x="-4" y="-4.5" width="8" height="9" rx="3" fill="#4A2470"/></g></g>;
    case 'pearls': return <g>{[-3, -2, -1, 0, 1, 2, 3].map((i) => { const x = 80 + i * 8.4, y = F + 25 + Math.abs(i) * -1.4 + (3 - Math.abs(i)) * 1.2; return <g key={i}><circle cx={x} cy={y} r="3.6" fill="#FFFDF8" stroke="#D9C8E8" strokeWidth="1"/><circle cx={x - 1} cy={y - 1.2} r="1" fill="#fff"/></g>; })}</g>;
    case 'scarf': return <g><path d={`M${80 + 14} ${F + 24}L${80 + 22} ${F + 50}L${80 + 34} ${F + 46}L${80 + 28} ${F + 22}Z`} fill="#5DB592" stroke="#2F8A66" strokeWidth="1.8" strokeLinejoin="round"/><path d={`M${80 + 22} ${F + 44}L${80 + 33} ${F + 40}`} stroke="#BFEBD8" strokeWidth="2.4"/></g>;
    default: return null;
  }
};
const gstAccClip = (g, B, T, F, u) => {
  const { w, h } = g;
  switch (g.acc) {
    case 'band': return <g><rect x="0" y={F - 27} width="160" height="10" fill="#7FCFAE" stroke="#2F8A66" strokeWidth="1.8"/><rect x="0" y={F - 23.4} width="160" height="2.6" fill="#fff" opacity=".8"/></g>;
    case 'nori': return <g><rect x="0" y={B - h * .34} width="160" height={h} fill="#22362D"/><path d={`M${80 - w} ${B - h * .34 + 5}H${80 + w}`} stroke="#3E5A4C" strokeWidth="2"/><path d={`M${80 - w * .6} ${B - h * .2}Q${80 - w * .2} ${B - h * .24} ${80 + w * .1} ${B - h * .2}`} stroke="#4E6E5C" strokeWidth="2" fill="none" strokeLinecap="round"/></g>;
    case 'scarf': return <g><rect x="0" y={F + 18} width="160" height="13" fill="#5DB592" stroke="#2F8A66" strokeWidth="1.8"/><path d={`M0 ${F + 22}H160`} stroke="#BFEBD8" strokeWidth="2"/></g>;
    default: return null;
  }
};
const gstTopClip = (g, T, u) => g.top === 'toast' ? <g><path d={`M0 ${T - 4}H160V${T + 14}Q150 ${T + 20} 140 ${T + 14}Q130 ${T + 21} 120 ${T + 15}Q110 ${T + 22} 100 ${T + 16}Q90 ${T + 23} 80 ${T + 16}Q70 ${T + 23} 60 ${T + 16}Q50 ${T + 22} 40 ${T + 15}Q30 ${T + 21} 20 ${T + 14}Q10 ${T + 20} 0 ${T + 14}Z`} fill={`url(#${u}ts)`}/><ellipse cx="70" cy={T + 6} rx="12" ry="3" fill="#fff" opacity=".45"/></g>
  : g.top === 'plumleaf' ? <ellipse cx={80 - g.w * .25} cy={T + g.h * .3} rx={g.w * .6} ry={g.h * .3} fill="#fff" opacity=".14"/>
  : g.top === 'leaf' ? <g>{[[60, 120], [96, 112], [70, 146], [104, 140], [84, 128], [58, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.4" fill="#fff" opacity=".35"/>)}</g> : null;

const gstFx = (g, pose, B, T) => {
  if (pose === 'arrive') return <g className="gst-puff">{[[80 - g.w - 16, B + 2, 7], [80 - g.w - 30, B - 4, 5], [80 - g.w - 40, B + 2, 3.6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke="#EBCDAE" strokeWidth="1.4" opacity=".95"/>)}</g>;
  if (pose === 'wait') { const by = Math.max(4, T - 52); return <g className="gst-bubble">
    <circle cx="112" cy={by + 58} r="3.6" fill="#fff" stroke="#EBCDAE" strokeWidth="1.6"/><circle cx="122" cy={by + 48} r="5.4" fill="#fff" stroke="#EBCDAE" strokeWidth="1.6"/>
    <rect x="114" y={by - 6} width="54" height="48" rx="21" fill="#fff" stroke="#EBCDAE" strokeWidth="2.2"/>
    <g transform={`translate(118 ${by - 6})`}><DinerDish id={g.fav} size={46}/></g></g>; }
  if (pose === 'happy') return <g className="gst-hearts">
    {[[80 - g.w - 12, T + 18, .9], [80 + g.w + 14, T + 6, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 7C-11-1-13-8-8-12C-4.5-14.5-1.2-13 0-10C1.2-13 4.5-14.5 8-12C13-8 11-1 0 7Z" fill="#FF6B81" stroke="#D9445E" strokeWidth="1.4"/>)}
    <path transform={`translate(${80 + g.w + 2} ${T + 30})`} d="M0-8l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#FFC94A"/></g>;
  return null;
};

const GuestChar = ({ id = 'olive', pose = 'wait', size = 120, still, style, noFx, build = 4 }) => {
  const g = DINER_GUESTS.find((x) => x.id === id) || DINER_GUESTS[0];
  const u = dnUid('g');
  const B = 166, T = B - g.h, D = gstBodyD(g.w, g.h, g.tw, B);
  const F = B - g.h * (g.faceK || .5), ex = g.w * .36;
  const arms = pose === 'arrive' ? [24, -150] : pose === 'happy' ? [150, -150] : [24, 158];
  const ax = g.w - 3, ay = F + 20;
  const tilt = pose === 'arrive' ? 5 : 0;
  return <svg className={'gst gst-' + pose + (still ? ' gst-still' : '')} width={size} height={size * 190 / 160} viewBox="0 0 160 190" role="img" aria-label={g.name + ' · ' + pose} style={{ display:'block', overflow:'visible', ...style }}>
    <defs>
      <radialGradient id={u + 'b'} cx=".36" cy=".28" r=".85"><stop offset="0" stopColor={g.c[0]}/><stop offset=".55" stopColor={g.c[1]}/><stop offset="1" stopColor={g.c[2]}/></radialGradient>
      <radialGradient id={u + 'cap'} cx=".35" cy=".25" r=".9"><stop offset="0" stopColor="#F59A6E"/><stop offset=".6" stopColor="#D9603A"/><stop offset="1" stopColor="#A83E22"/></radialGradient>
      <linearGradient id={u + 'ts'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9803E"/><stop offset="1" stopColor="#F2BC7E"/></linearGradient>
      <clipPath id={u + 'c'}><path d={D}/></clipPath>
    </defs>
    {build > 3 && <ellipse className="gst-shadow" cx="80" cy={B + 6} rx={g.w + 8} ry="6.5" fill={DN_SH} opacity=".2"/>}
    <g className="gst-body" style={{ transform:`rotate(${tilt}deg)` }}>
      <ellipse cx={80 - 15} cy={B + (pose === 'arrive' ? -3 : 1)} rx="11.5" ry="6.6" fill={g.c[2]} stroke={g.ink} strokeWidth="2.2"/>
      <ellipse cx={80 + 15} cy={B + 1} rx="11.5" ry="6.6" fill={g.c[2]} stroke={g.ink} strokeWidth="2.2"/>
      {gstAccBack(g, B)}
      <path d={D} fill={build > 1 ? `url(#${u}b)` : g.c[1]}/>
      <g clipPath={`url(#${u}c)`}>
        {gstTopClip(g, T, u)}{gstAccClip(g, B, T, F, u)}
        {build > 2 && <>
        <ellipse cx={80 + g.w * .9} cy={B - g.h * .32} rx={g.w * .55} ry={g.h * .6} fill={g.ink} opacity=".13"/>
        <ellipse cx="80" cy={B + 6} rx={g.w} ry={g.h * .14} fill={g.ink} opacity=".14"/>
        <path d={D} fill="none" stroke="#fff" strokeWidth="5" opacity=".4" transform="translate(3.4 2.6)"/></>}
      </g>
      <path d={D} fill="none" stroke={g.ink} strokeWidth="3"/>
      {build > 3 && <ellipse cx={80 - g.w * .42} cy={T + g.h * .2} rx={g.w * .2} ry={g.h * .065} fill="#fff" opacity=".75" transform={`rotate(-30 ${80 - g.w * .42} ${T + g.h * .2})`}/>}
      {gstTopper(g, T, u)}
      {[-1, 1].map((s) => <ellipse key={s} cx={80 + s * g.w * .58} cy={F + 10} rx="7" ry="4.2" fill={g.cheek} opacity={pose === 'happy' ? .85 : .6}/>)}
      {gstEye(80 - ex, F, g, pose, 0)}{gstEye(80 + ex, F, g, pose, 1)}
      {gstMouth(F + 11, pose, g)}
      {gstAccFront(g, B, F, ex, u)}
      {gstArm(80 - ax, ay, arms[0], g, u, 'L')}{gstArm(80 + ax, ay, arms[1], g, u, 'R')}
    </g>
    {!noFx && gstFx(g, pose, B, T)}
  </svg>;
};

const DN_CHAR_CSS = `.gst g{transform-box:view-box}
.gst .gst-body{transform-origin:80px 168px}
.gst .gst-arm{transform-box:view-box;transform-origin:0 0}
.gst .gst-blink{transform-box:fill-box;transform-origin:50% 50%;animation:chfBlink 4.6s ease-in-out infinite}
.gst-arrive .gst-body{animation:gstWalk .62s ease-in-out infinite alternate}
.gst-arrive .gst-armR{animation:gstWave .62s ease-in-out infinite alternate}
.gst-arrive .gst-puff circle{transform-box:fill-box;transform-origin:50% 50%;animation:gstPuff 1.24s ease-out infinite}
.gst-arrive .gst-puff circle:nth-child(2){animation-delay:-.4s}.gst-arrive .gst-puff circle:nth-child(3){animation-delay:-.8s}
.gst-wait .gst-body{animation:gstBreathe 3.2s ease-in-out infinite}
.gst-wait .gst-bubble{transform-box:view-box;transform-origin:140px 40px;animation:gstBob 2.4s ease-in-out infinite}
.gst-happy .gst-body{animation:gstHop 1.1s cubic-bezier(.33,0,.4,1) infinite}
.gst-happy .gst-shadow{transform-box:fill-box;transform-origin:50% 50%;animation:gstShadow 1.1s cubic-bezier(.33,0,.4,1) infinite}
.gst-happy .gst-hearts path{transform-box:fill-box;transform-origin:50% 50%;animation:gstHeart 1.1s ease-out infinite}
.gst-still *, .gst-still{animation:none!important}
@keyframes gstWalk{0%{transform:rotate(3deg) translateY(0)}100%{transform:rotate(7deg) translateY(-4px)}}
@keyframes gstWave{0%{transform:rotate(-140deg)}100%{transform:rotate(-165deg)}}
@keyframes gstPuff{0%{transform:scale(.4);opacity:0}30%{opacity:.95}100%{transform:scale(1.2) translateX(-6px);opacity:0}}
@keyframes gstBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.015,.985)}}
@keyframes gstBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes gstHop{0%,100%{transform:translateY(0) scale(1.04,.95)}18%{transform:translateY(0) scale(.96,1.05)}45%{transform:translateY(-12px) scale(1,1)}70%{transform:translateY(0) scale(1.05,.94)}}
@keyframes gstShadow{0%,100%,70%{transform:scale(1)}45%{transform:scale(.78);opacity:.12}}
@keyframes gstHeart{0%{transform:translateY(4px) scale(.6);opacity:0}30%{opacity:1}100%{transform:translateY(-10px) scale(1.05);opacity:0}}
.chf-dinerCarry .chf-root{animation:dnCarry .9s ease-in-out infinite}
.chf-dinerCarry .chf-head{animation:chfHeadSway 1.8s ease-in-out infinite}
.chf-dinerServe .chf-root{animation:chfBreathe 2.4s ease-in-out infinite}
.chf-dinerServe .chf-armR{--s:-6deg;animation:chfSwing 2.4s ease-in-out infinite}
.chf-dinerServe .chf-head{animation:chfHeadSway 4.8s ease-in-out infinite}
@keyframes dnCarry{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-4px) rotate(1.2deg)}}
.dn-steam path,.dn-steam{animation:dnSteam 2.1s ease-in-out infinite}
@keyframes dnSteam{0%{transform:translateY(4px);opacity:0}35%{opacity:.85}100%{transform:translateY(-6px);opacity:0}}
@media (prefers-reduced-motion:reduce){.gst *,.gst,.dn-steam,.dn-steam path,.chf *{animation:none!important}}`;
(() => { if (document.getElementById('dn-char-css')) return; const s = document.createElement('style'); s.id = 'dn-char-css'; s.textContent = DN_CHAR_CSS; document.head.appendChild(s); })();

Object.assign(window, { ChefDiner, GuestChar, DINER_GUESTS, DINER_GUEST_POSES, DINER_CHEF_POSES });
