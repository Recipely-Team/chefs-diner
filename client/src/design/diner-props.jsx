// Chef's Diner · props. Kitchen stations (120×140, floor line y 134), tables (120×90), chairs (80×100), decor (96×96).
// Projection: front-top 3/4. Every object shows its top face (lighter) and front face (base), lit from the top-left window.
const dnShadow = (cx, cy, rx, ry = 6) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={DN_SH} opacity=".2"/>;
const dnHi = (d, w = 2.4, o = .8) => <path d={d} stroke="#fff" strokeWidth={w} strokeLinecap="round" fill="none" opacity={o}/>;

const DN_STATION = {
  stove: (u) => <g>{dnShadow(60, 134, 54)}
    <rect x="12" y="22" width="96" height="30" rx="8" fill={`url(#${u}cr)`} stroke="#C9A383" strokeWidth="2"/>
    {[30, 50, 70, 90].map((x) => <g key={x}><circle cx={x} cy="37" r="5.4" fill="#FF8A3D" stroke="#B8501A" strokeWidth="1.6"/><circle cx={x - 1.6} cy="35.4" r="1.6" fill="#fff" opacity=".7"/></g>)}
    <rect x="8" y="64" width="104" height="68" rx="9" fill={`url(#${u}cr)`} stroke="#C9A383" strokeWidth="2"/>
    <rect x="6" y="48" width="108" height="22" rx="8" fill="#3B3440" stroke="#241E28" strokeWidth="2"/>
    {[34, 86].map((x) => <g key={x}><ellipse cx={x} cy="58" rx="17" ry="6.4" fill="#1E1A22"/><ellipse cx={x} cy="58" rx="12" ry="4.2" fill="none" stroke={`url(#${u}fl)`} strokeWidth="3"/><ellipse cx={x} cy="58" rx="6" ry="2" fill="#4A4250"/></g>)}
    {dnHi('M14 52Q30 49.6 50 49.6', 1.8, .4)}
    <rect x="20" y="78" width="80" height="44" rx="7" fill="#F7E6D0" stroke="#C9A383" strokeWidth="1.8"/>
    <rect x="29" y="86" width="62" height="26" rx="5" fill={`url(#${u}ow)`} stroke="#8A5A3A" strokeWidth="1.6"/>
    <rect x="26" y="73" width="68" height="4.6" rx="2.3" fill="#E1E4EC" stroke="#9AA0AE" strokeWidth="1.2"/>
    {dnHi('M33 90Q34 98 36 106', 2.4, .5)}
    <g transform="translate(86 34)"><rect x="-15" y="12" width="30" height="20" rx="5" fill={`url(#${u}cp)`} stroke="#8A3A10" strokeWidth="1.8"/><ellipse cx="0" cy="12" rx="16" ry="4.4" fill="#FFB47A" stroke="#8A3A10" strokeWidth="1.8"/><rect x="-3" y="5" width="6" height="5" rx="2" fill="#8A3A10"/>{dnHi('M-10 17Q-10 25-7 28', 2.4, .55)}</g>
    {dnSteam([80, 90], 40)}
  </g>,
  grill: (u) => <g>{dnShadow(60, 134, 54)}
    <rect x="8" y="64" width="104" height="68" rx="9" fill={`url(#${u}gr)`} stroke="#2E2228" strokeWidth="2"/>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 17} y="82" width="11" height="34" rx="5.5" fill="#3A2C34" opacity=".75"/>)}
    {[30, 60, 90].map((x) => <circle key={x} cx={x} cy="124" r="0" />)}
    <rect x="6" y="44" width="108" height="26" rx="8" fill="#2A2228" stroke="#18121A" strokeWidth="2"/>
    <rect x="12" y="49" width="96" height="16" rx="5" fill={`url(#${u}em)`}/>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${17 + i * 12} 49V65`} stroke="#3B3440" strokeWidth="3.6"/>)}
    {[[40, 56], [70, 55]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 2} rx="13" ry="5" fill="#4E2412"/><ellipse cx={x} cy={y} rx="13" ry="5" fill="#8E4A2A" stroke="#4E2412" strokeWidth="1.4"/><path d={`M${x - 8} ${y - 1}L${x - 2} ${y + 2}M${x - 1} ${y - 2.6}L${x + 5} ${y + .6}M${x + 5} ${y - 3}L${x + 10} ${y}`} stroke="#4E2412" strokeWidth="1.6" strokeLinecap="round"/></g>)}
    <g transform="translate(94 55)"><ellipse cx="0" cy="0" rx="8" ry="4" fill="#FFD84A" stroke="#C89A2E" strokeWidth="1.2"/>{[-4, 0, 4].map((d) => <circle key={d} cx={d} cy="-.6" r="1.4" fill="#FFF0A0"/>)}</g>
    {[30, 60, 90].map((x) => <g key={'k' + x}><circle cx={x} cy="74" r="4.6" fill="#FF8A3D" stroke="#B8501A" strokeWidth="1.4"/></g>)}
    {dnHi('M14 68H60', 1.6, .3)}
    <g opacity=".7">{[[44, 40, 7], [56, 30, 9], [70, 20, 7]].map(([x, y, r], i) => <circle key={i} className="dn-steam" style={{ animationDelay: i * -.6 + 's' }} cx={x} cy={y} r={r} fill="#EFE3E7"/>)}</g>
  </g>,
  oven: (u) => <g>{dnShadow(60, 134, 50)}
    <rect x="12" y="92" width="96" height="40" rx="6" fill={`url(#${u}br)`} stroke="#8A3A22" strokeWidth="2"/>
    {[[100, 0], [112, 8], [124, 0]].map(([y, o], i) => <path key={i} d={`M14 ${y}H106`} stroke="#B8502E" strokeWidth="1.4" opacity=".6"/>)}
    {[22, 42, 62, 82, 100].map((x, i) => <path key={x} d={`M${x + (i % 2) * 8} 92V132`} stroke="#B8502E" strokeWidth="1.2" opacity=".4"/>)}
    <rect x="50" y="10" width="20" height="30" rx="3" fill="#6B5A60" stroke="#3B3440" strokeWidth="2"/><rect x="47" y="8" width="26" height="7" rx="3" fill="#8A7A80" stroke="#3B3440" strokeWidth="2"/>
    <path d="M14 96C14 46 106 46 106 96Z" fill={`url(#${u}dm)`} stroke="#8A3A22" strokeWidth="2.2" strokeLinejoin="round"/>
    {[[30, 72, 52], [46, 60, 60], [74, 60, 74], [90, 72, 82]].map(([x, y], i) => <path key={i} d={`M${x - 8} ${y + 2}Q${x} ${y - 4} ${x + 8} ${y + 2}`} stroke="#B8502E" strokeWidth="1.4" fill="none" opacity=".6"/>)}
    <path d="M38 96C38 72 82 72 82 96Z" fill="#3A1A14" stroke="#6B2A1A" strokeWidth="2"/>
    <ellipse cx="60" cy="94" rx="20" ry="11" fill={`url(#${u}fi)`}/>
    {[[52, 0], [60, 1], [68, 0]].map(([x, b], i) => <path key={i} d={`M${x - 5} 95Q${x - 4} ${84 - b * 4} ${x} ${80 - b * 4}Q${x + 4} ${86 - b * 4} ${x + 5} 95Z`} fill={i === 1 ? '#FFE49A' : '#FFB347'}/>)}
    <path d="M36 96H84" stroke="#6B2A1A" strokeWidth="3" strokeLinecap="round"/>
    {dnHi('M24 80C26 66 36 57 48 54', 3.2, .45)}
    <g transform="translate(96 120)"><rect x="-8" y="-6" width="22" height="7" rx="3.5" fill="#B8742E" stroke="#7A4524" strokeWidth="1.2" transform="rotate(-8)"/><rect x="-6" y="-13" width="20" height="7" rx="3.5" fill="#C98854" stroke="#7A4524" strokeWidth="1.2" transform="rotate(6)"/></g>
  </g>,
  counter: (u) => <g>{dnShadow(60, 134, 54)}
    <rect x="8" y="66" width="104" height="66" rx="8" fill={`url(#${u}mt)`} stroke="#2F8A66" strokeWidth="2"/>
    {[14, 62].map((x) => <g key={x}><rect x={x} y="78" width="44" height="46" rx="6" fill="#9EDBC0" stroke="#2F8A66" strokeWidth="1.6"/><rect x={x === 14 ? 50 : 66} y="94" width="3.6" height="14" rx="1.8" fill="#E1E4EC" stroke="#9AA0AE" strokeWidth="1"/></g>)}
    <rect x="4" y="50" width="112" height="22" rx="7" fill={`url(#${u}wd)`} stroke="#8E5030" strokeWidth="2"/>
    <rect x="4" y="64" width="112" height="8" rx="4" fill="#B87444" stroke="#8E5030" strokeWidth="1.6"/>
    {dnHi('M10 54H70', 1.8, .55)}
    <rect x="18" y="47" width="46" height="16" rx="5" fill="#F2CFA0" stroke="#B8803E" strokeWidth="1.6"/>
    <path d="M28 54L52 52" stroke="#9AA0AE" strokeWidth="3.4" strokeLinecap="round"/><rect x="50" y="50" width="12" height="4.6" rx="2" fill="#5E321D" transform="rotate(-5 56 52)"/>
    {[[30, 49], [38, 47]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="5" fill="#E8513A" stroke="#B8361E" strokeWidth="1.2"/><circle cx={x - 1.6} cy={y - 1.6} r="1.3" fill="#fff" opacity=".7"/></g>)}
    <g transform="translate(90 48)"><ellipse cx="0" cy="8" rx="13" ry="3.4" fill="#E1E4EC" stroke="#9AA0AE" strokeWidth="1.2"/><path d="M-10 7C-10-4 10-4 10 7Z" fill={`url(#${u}bl)`} stroke="#B8803E" strokeWidth="1.6"/><circle cx="0" cy="-3.4" r="2.6" fill="#E2A65E" stroke="#B8803E" strokeWidth="1.2"/>{dnHi('M-6 3C-6-.5-4-1.8-1.6-2.4', 1.8, .8)}</g>
  </g>,
  sink: (u) => <g>{dnShadow(60, 134, 54)}
    <rect x="8" y="66" width="104" height="66" rx="8" fill={`url(#${u}bt)`} stroke="#C79A3A" strokeWidth="2"/>
    {[14, 62].map((x) => <g key={x}><rect x={x} y="78" width="44" height="46" rx="6" fill="#FFE9A8" stroke="#C79A3A" strokeWidth="1.6"/><circle cx={x === 14 ? 52 : 68} cy="101" r="2.6" fill="#E1E4EC" stroke="#9AA0AE" strokeWidth="1"/></g>)}
    <rect x="4" y="50" width="112" height="22" rx="7" fill="#F4EEE8" stroke="#B8AEA8" strokeWidth="2"/>
    <rect x="20" y="53" width="56" height="15" rx="5" fill={`url(#${u}st)`} stroke="#8A909E" strokeWidth="1.6"/>
    <ellipse cx="48" cy="61" rx="22" ry="4.6" fill="#BFE3FF" opacity=".9"/>
    {[[36, 59, 3.4], [44, 57, 4.6], [54, 59, 3], [60, 56, 2.4]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#fff" stroke="#BFD3FF" strokeWidth=".8"/><circle cx={x - r * .3} cy={y - r * .35} r={r * .3} fill="#BFE3FF"/></g>)}
    <path d="M48 52V36Q48 28 56 28H62Q66 28 66 34V40" stroke="#C8CDD8" strokeWidth="5.6" fill="none" strokeLinecap="round"/><path d="M48 52V36Q48 28 56 28H62Q66 28 66 34V40" stroke="#F4F6FA" strokeWidth="2" fill="none" strokeLinecap="round" transform="translate(-1 -1)"/>
    {[40, 56].map((x) => <circle key={x} cx={x} cy="48" r="3.4" fill="#FF8A3D" stroke="#B8501A" strokeWidth="1.2"/>)}
    <g transform="translate(96 40)">{[0, 1, 2].map((i) => <ellipse key={i} cx="0" cy={16 - i * 4} rx="12" ry="4" fill="#FFFDF8" stroke="#D2B596" strokeWidth="1.3"/>)}<rect x="-14" y="-6" width="28" height="4" rx="2" fill="#2F5BD6" opacity=".0"/></g>
    {dnHi('M10 54H18', 1.8, .7)}
  </g>,
  fridge: (u) => <g>{dnShadow(60, 134, 40)}
    <path d="M26 132V30C26 16 36 8 50 8H70C84 8 94 16 94 30V132Z" fill={`url(#${u}fr)`} stroke="#2F8A66" strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="M26 56H94" stroke="#2F8A66" strokeWidth="2"/>
    <rect x="80" y="28" width="6" height="22" rx="3" fill="#F4F6FA" stroke="#9AA0AE" strokeWidth="1.4"/><rect x="80" y="64" width="6" height="34" rx="3" fill="#F4F6FA" stroke="#9AA0AE" strokeWidth="1.4"/>
    <rect x="34" y="66" width="22" height="26" rx="2" fill="#FFFDF8" stroke="#D2B596" strokeWidth="1.2" transform="rotate(-6 45 79)"/>
    {[72, 76, 80, 84].map((y) => <path key={y} d={`M38 ${y}H52`} stroke="#C7A9B4" strokeWidth="1.4" transform="rotate(-6 45 79)"/>)}
    <circle cx="45" cy="64" r="3" fill="#FF6B81" stroke="#D9445E" strokeWidth="1"/>
    <path d="M60 104C56 101 55 97 58 95C60 94 62 95 62 97C62 95 64 94 66 95C69 97 68 101 64 104L62 106Z" fill="#FF8A3D" stroke="#D9621C" strokeWidth="1.2"/>
    <rect x="36" y="22" width="14" height="14" rx="7" fill="#FFE49A" stroke="#E39A1B" strokeWidth="1.4"/>
    {dnHi('M32 40V28C32 20 38 14 46 13.4', 3, .6)}{dnHi('M32 66V120', 3, .35)}
    <rect x="30" y="128" width="12" height="5" rx="2" fill="#9AA0AE"/><rect x="78" y="128" width="12" height="5" rx="2" fill="#9AA0AE"/>
  </g>,
};
const DN_STATION_DEFS = (u) => <defs>
  {dnGrad(u + 'cr', [[0, '#FFF8EE'], [1, '#F0D9BE']])}
  {dnGrad(u + 'ow', [[0, '#FFD27A'], [.5, '#F08A3D'], [1, '#8A3A1A']])}
  {dnGrad(u + 'cp', [[0, '#FFA45E'], [1, '#C8561A']], 1, 0)}
  <linearGradient id={u + 'fl'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6FB2FF"/><stop offset=".5" stopColor="#FFB347"/><stop offset="1" stopColor="#6FB2FF"/></linearGradient>
  {dnGrad(u + 'gr', [[0, '#7A5E6A'], [1, '#4A3540']])}
  {dnRad(u + 'em', [[0, '#FFD27A'], [.5, '#FF7A2E'], [1, '#8A2A12']], .5, .5, .7)}
  {dnGrad(u + 'br', [[0, '#E8805A'], [1, '#C25A3A']])}
  {dnRad(u + 'dm', [[0, '#FFB894'], [.55, '#E0754E'], [1, '#B04A2E']], .35, .25, .9)}
  {dnRad(u + 'fi', [[0, '#FFF0A0'], [.5, '#FF9A3D'], [1, 'rgba(255,120,40,0)']], .5, .6, .6)}
  {dnGrad(u + 'mt', [[0, '#A8E3C8'], [1, '#6EC4A0']])}
  {dnGrad(u + 'wd', [[0, '#EBB884'], [1, '#C98854']])}
  {dnGrad(u + 'bl', [[0, '#FFE6B0'], [1, '#E2A65E']])}
  {dnGrad(u + 'bt', [[0, '#FFEFB8'], [1, '#F7D27A']])}
  {dnGrad(u + 'st', [[0, '#9AA0AE'], [1, '#D9DEE8']])}
  {dnRad(u + 'fr', [[0, '#DFF7EC'], [.6, '#A8E3C8'], [1, '#6EC4A0']], .3, .2, 1)}
</defs>;
const DINER_STATIONS = [['stove','Stove'],['grill','Grill'],['oven','Oven'],['counter','Counter'],['sink','Sink'],['fridge','Fridge']];
const DinerStation = ({ id = 'stove', size = 120, style }) => { const u = dnUid('st'); return <svg width={size} height={size * 140 / 120} viewBox="0 0 120 140" aria-hidden="true" style={{ display:'block', overflow:'visible', ...style }}>{DN_STATION_DEFS(u)}{DN_STATION[id](u)}</svg>; };

// Tables & chairs · three sets
const DINER_SETS = [['cozy','Cozy wood'],['retro','Retro diner'],['garden','Garden']];
const DN_TABLE = {
  cozy: (u) => <g>{dnShadow(60, 86, 40, 5)}
    <rect x="54" y="44" width="12" height="38" rx="3" fill="#8E5030"/><ellipse cx="60" cy="83" rx="22" ry="5" fill="#9A5A34" stroke="#5E321D" strokeWidth="1.6"/>
    <ellipse cx="60" cy="40" rx="54" ry="19" fill="#9A5A34" stroke="#5E321D" strokeWidth="2"/>
    <ellipse cx="60" cy="35" rx="54" ry="19" fill={`url(#${u}wd)`} stroke="#5E321D" strokeWidth="2"/>
    <ellipse cx="60" cy="35" rx="40" ry="13" fill={`url(#${u}gp)`} stroke="#E0A070" strokeWidth="1.4"/>
    {dnHi('M14 30Q24 20 46 17', 2.6, .6)}
  </g>,
  retro: (u) => <g>{dnShadow(60, 86, 40, 5)}
    <rect x="55" y="48" width="10" height="34" rx="4" fill={`url(#${u}cm)`} stroke="#8A909E" strokeWidth="1.4"/><ellipse cx="60" cy="83" rx="20" ry="4.6" fill="#C8CDD8" stroke="#8A909E" strokeWidth="1.6"/>
    <rect x="6" y="20" width="108" height="34" rx="12" fill={`url(#${u}cm)`} stroke="#8A909E" strokeWidth="1.8"/>
    <rect x="6" y="16" width="108" height="32" rx="12" fill={`url(#${u}lm)`} stroke="#2F8A66" strokeWidth="2"/>
    {[[24, 26], [80, 38], [52, 22], [96, 24], [36, 40]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l4 -2`} stroke="#FFFDF8" strokeWidth="2" strokeLinecap="round" opacity=".7"/>)}
    {dnHi('M16 22H58', 2.4, .7)}
  </g>,
  garden: (u) => <g>{dnShadow(60, 86, 40, 5)}
    {[[-1, 40], [1, 40]].map(([s], i) => <path key={i} d={`M${60 + s * 24} 44C${60 + s * 26} 60 ${60 + s * 34} 70 ${60 + s * 38} 84`} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round"/>)}
    {[-1, 1].map((s) => <path key={'l' + s} d={`M${60 + s * 24} 44C${60 + s * 26} 60 ${60 + s * 34} 70 ${60 + s * 38} 84`} stroke="#B9AFC8" strokeWidth="1.4" fill="none" transform={`translate(${s * 1.8} 0)`}/>)}
    <path d="M60 44V82" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><path d="M62 44V82" stroke="#B9AFC8" strokeWidth="1.4"/>
    <ellipse cx="60" cy="38" rx="50" ry="17" fill="#E6DEEE" stroke="#9A8EAE" strokeWidth="1.8"/>
    <ellipse cx="60" cy="34" rx="50" ry="17" fill={`url(#${u}wt)`} stroke="#9A8EAE" strokeWidth="1.8"/>
    <ellipse cx="60" cy="34" rx="38" ry="12" fill="none" stroke="#D6CCE2" strokeWidth="1.4"/>
    {[0, 45, 90, 135].map((r) => <path key={r} d="M60 22V46" stroke="#E6DEEE" strokeWidth="1.2" transform={`rotate(${r} 60 34) scale(1 1)`} opacity=".9"/>)}
    {dnHi('M18 30Q26 21 46 18', 2.4, .8)}
  </g>,
};
const DN_CHAIR = {
  cozy: (u) => <g>{dnShadow(40, 96, 28, 4)}
    {[16, 64].map((x) => <rect key={x} x={x - 3} y="54" width="6" height="40" rx="3" fill="#8E5030"/>)}
    <rect x="12" y="6" width="56" height="54" rx="14" fill={`url(#${u}wd)`} stroke="#5E321D" strokeWidth="2"/>
    {[28, 40, 52].map((x) => <rect key={x} x={x - 3} y="16" width="6" height="34" rx="3" fill="#9A5A34"/>)}
    <rect x="8" y="58" width="64" height="14" rx="7" fill="#FF8A3D" stroke="#B8501A" strokeWidth="2"/>{dnHi('M14 62H40', 2, .7)}
  </g>,
  retro: (u) => <g>{dnShadow(40, 96, 28, 4)}
    <rect x="36" y="64" width="8" height="30" rx="4" fill={`url(#${u}cm)`} stroke="#8A909E" strokeWidth="1.2"/><ellipse cx="40" cy="94" rx="16" ry="4" fill="#C8CDD8" stroke="#8A909E" strokeWidth="1.4"/>
    <path d="M10 60V22C10 10 20 4 40 4C60 4 70 10 70 22V60Z" fill={`url(#${u}rd)`} stroke="#A8301E" strokeWidth="2"/>
    {[24, 40, 56].map((x) => <path key={x} d={`M${x} 12V54`} stroke="#C8402A" strokeWidth="2"/>)}
    <rect x="6" y="56" width="68" height="13" rx="6.5" fill="#E8513A" stroke="#A8301E" strokeWidth="2"/><rect x="6" y="64" width="68" height="5" rx="2.5" fill="#D9DEE8"/>{dnHi('M16 12Q24 7 34 7', 2.6, .7)}
  </g>,
  garden: (u) => <g>{dnShadow(40, 96, 28, 4)}
    {[18, 62].map((x) => <path key={x} d={`M${x} 62L${x + (x < 40 ? -4 : 4)} 94`} stroke="#B07A44" strokeWidth="5" strokeLinecap="round"/>)}
    <ellipse cx="40" cy="34" rx="30" ry="30" fill={`url(#${u}rt)`} stroke="#9A6A34" strokeWidth="2"/>
    {[-18, -9, 0, 9, 18].map((d) => <path key={d} d={`M${40 + d} 8Q${40 + d * 1.4} 34 ${40 + d} 60`} stroke="#C99A5A" strokeWidth="1.4" fill="none"/>)}
    {[18, 30, 42, 52].map((y) => <path key={y} d={`M14 ${y}Q40 ${y + 4} 66 ${y}`} stroke="#E8C48A" strokeWidth="1.2" fill="none"/>)}
    <rect x="10" y="56" width="60" height="14" rx="7" fill="#FFF8EF" stroke="#C9A383" strokeWidth="2"/>
  </g>,
};
const DN_SET_DEFS = (u) => <defs>
  {dnGrad(u + 'wd', [[0, '#E7B27E'], [1, '#B87444']])}
  <pattern id={u + 'gp'} width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#FFF8EF"/><rect width="5" height="10" fill="#FFB47A" opacity=".55"/><rect width="10" height="5" fill="#FFB47A" opacity=".55"/></pattern>
  <radialGradient id={u + 'gh'} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#FFF1E4"/><stop offset="1" stopColor="#FFE0C7"/></radialGradient>
  {dnGrad(u + 'cm', [[0, '#F4F6FA'], [1, '#A8AEBC']], 1, 0)}
  {dnGrad(u + 'lm', [[0, '#D6F5E6'], [1, '#9EDBC0']])}
  {dnGrad(u + 'wt', [[0, '#FFFFFF'], [1, '#F1ECF6']])}
  {dnGrad(u + 'rd', [[0, '#FF7A5E'], [1, '#D9442B']])}
  {dnRad(u + 'rt', [[0, '#F7D9A4'], [1, '#D9A866']])}
</defs>;
const DinerTable = ({ set = 'cozy', size = 120, style, children }) => { const u = dnUid('tb'); return <svg width={size} height={size * 90 / 120} viewBox="0 0 120 90" aria-hidden="true" style={{ display:'block', overflow:'visible', ...style }}>{DN_SET_DEFS(u)}{DN_TABLE[set](u)}{children}</svg>; };
const DinerChair = ({ set = 'cozy', size = 80, style }) => { const u = dnUid('ch'); return <svg width={size} height={size * 100 / 80} viewBox="0 0 80 100" aria-hidden="true" style={{ display:'block', overflow:'visible', ...style }}>{DN_SET_DEFS(u)}{DN_CHAIR[set](u)}</svg>; };

// Decor · 96×96
const DN_POT = (u, x = 48, y = 92, w = 22) => <g>{dnShadow(x, y, w + 4, 4)}<path d={`M${x - w} ${y - 30}H${x + w}L${x + w - 5} ${y - 2}Q${x} ${y + 2} ${x - w + 5} ${y - 2}Z`} fill={`url(#${u}tc)`} stroke="#9A3E24" strokeWidth="1.8" strokeLinejoin="round"/><rect x={x - w - 3} y={y - 34} width={w * 2 + 6} height="8" rx="3" fill="#E8805A" stroke="#9A3E24" strokeWidth="1.8"/>{dnHi(`M${x - w + 5} ${y - 24}L${x - w + 8} ${y - 8}`, 2.4, .45)}</g>;
const DN_DECOR = {
  monstera: (u) => <g>{[[-40, 34, 40, 1], [30, 60, 36, .9], [-5, 48, 22, 1.1], [-70, 28, 52, .8], [62, 66, 48, .8]].map(([r, x, y, s], i) =>
      <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-12-6-18-22-8-32C0-38 10-34 12-26C18-30 26-22 20-12C16-4 8 0 0 0Z" fill={i % 2 ? '#4E9A38' : '#5DB04A'} stroke="#2E6A2A" strokeWidth="1.8" strokeLinejoin="round"/><path d="M0 0Q2-14 4-28M2-10L-8-16M3-18L-6-25M2-10L14-16M3-18L12-24" stroke="#2E6A2A" strokeWidth="1.4" fill="none"/></g>)}
    <path d="M48 64V40" stroke="#3E7A2E" strokeWidth="3"/>{DN_POT(u)}</g>,
  lamp: (u) => <g><ellipse cx="48" cy="80" rx="36" ry="12" fill={`url(#${u}gl)`}/><path d="M48 0V30" stroke="#5C3A4A" strokeWidth="2"/>
    <path d="M22 52C22 34 34 28 48 28C62 28 74 34 74 52Z" fill={`url(#${u}lp)`} stroke="#B8501A" strokeWidth="2" strokeLinejoin="round"/>
    <ellipse cx="48" cy="52" rx="26" ry="5" fill="#FFE49A" stroke="#B8501A" strokeWidth="1.6"/><circle cx="48" cy="55" r="6" fill="#FFF6C2" stroke="#E3B44A" strokeWidth="1.2"/>{dnHi('M29 46C29 38 34 34 41 32', 3, .65)}<rect x="44" y="24" width="8" height="6" rx="2" fill="#5C3A4A"/></g>,
  clock: (u) => <g>{dnShadow(48, 90, 20, 3)}<circle cx="48" cy="48" r="38" fill="#D9621C"/><circle cx="48" cy="46" r="38" fill="#FF8A3D" stroke="#B8501A" strokeWidth="2"/><circle cx="48" cy="46" r="30" fill={`url(#${u}cf)`} stroke="#E0A070" strokeWidth="1.6"/>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <circle key={i} cx={48 + Math.sin(i * Math.PI / 6) * 24} cy={46 - Math.cos(i * Math.PI / 6) * 24} r={i % 3 ? 1.6 : 3} fill="#5C3A4A"/>)}
    <g transform="rotate(-50 48 46)"><path d="M48 46V26" stroke="#5C3A4A" strokeWidth="3" strokeLinecap="round"/><ellipse cx="48" cy="24" rx="4" ry="6" fill="#5C3A4A"/></g>
    <g transform="rotate(70 48 46)"><path d="M48 46V20" stroke="#5C3A4A" strokeWidth="2.4" strokeLinecap="round"/><path d="M44 16V22M48 16V22M52 16V22M44 22H52" stroke="#5C3A4A" strokeWidth="1.8" strokeLinecap="round"/></g>
    <circle cx="48" cy="46" r="3.4" fill="#5C3A4A"/>{dnHi('M24 30C28 22 36 16 46 15', 3, .7)}</g>,
  chalkboard: (u) => <g>{dnShadow(48, 92, 30, 4)}<path d="M20 90L34 12M76 90L62 12" stroke="#9A5A34" strokeWidth="5" strokeLinecap="round"/>
    <rect x="16" y="14" width="64" height="58" rx="6" fill="#C98854" stroke="#7A4524" strokeWidth="2"/><rect x="21" y="19" width="54" height="48" rx="3" fill={`url(#${u}cb)`}/>
    <text x="48" y="34" textAnchor="middle" fontFamily="'Lilita One',sans-serif" fontSize="11" fill="#FFF8EF">{(window.dnTl ?? ((x) => x))('TODAY')}</text>
    <path d="M28 42H56M28 49H50M28 56H60" stroke="#FFF8EF" strokeWidth="2" strokeLinecap="round" opacity=".75"/><path d="M62 47l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z" fill="#FFE49A"/>
    <rect x="18" y="70" width="60" height="5" rx="2" fill="#9A5A34"/></g>,
  rug: (u) => <g>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${12 + i * 9} 74V80`} stroke="#E0A070" strokeWidth="2" strokeLinecap="round"/>)}
    <ellipse cx="48" cy="56" rx="44" ry="20" fill="#C9603A"/><ellipse cx="48" cy="54" rx="44" ry="20" fill="#FF8A3D" stroke="#B8501A" strokeWidth="2"/><ellipse cx="48" cy="54" rx="34" ry="14.5" fill="#FFF1E2"/><ellipse cx="48" cy="54" rx="24" ry="9.6" fill="#7FCFAE" stroke="#3E9C76" strokeWidth="1.4"/><ellipse cx="48" cy="54" rx="12" ry="4.6" fill="#FFE49A"/>
    {[0, 60, 120, 180, 240, 300].map((r) => <circle key={r} cx={48 + Math.cos(r * Math.PI / 180) * 29} cy={54 + Math.sin(r * Math.PI / 180) * 12.2} r="2.2" fill="#FF6B81"/>)}</g>,
  lights: (u) => <g><path d="M2 20Q48 52 94 20" stroke="#5C3A4A" strokeWidth="1.8" fill="none"/>
    {[[12, 27, '#FFC94A'], [28, 36, '#FF8A3D'], [48, 40, '#7FCFAE'], [68, 36, '#FF6B81'], [84, 27, '#FFC94A']].map(([x, y, c], i) => <g key={i}><circle cx={x} cy={y + 10} r="12" fill={c} opacity=".22"/><rect x={x - 2.4} y={y - 1} width="4.8" height="5" rx="1" fill="#5C3A4A"/><ellipse cx={x} cy={y + 9} rx="5" ry="6.6" fill={c} stroke="#fff" strokeWidth="1.2"/><ellipse cx={x - 1.6} cy={y + 7} rx="1.4" ry="2.2" fill="#fff" opacity=".85"/></g>)}</g>,
  breadshelf: (u) => <g>{dnShadow(48, 92, 36, 4)}<rect x="10" y="14" width="76" height="78" rx="6" fill="#9A5A34" stroke="#5E321D" strokeWidth="2"/><rect x="15" y="19" width="66" height="68" rx="3" fill="#6B3A22"/>
    {[50, 86].map((y) => <rect key={y} x="10" y={y} width="76" height="7" rx="2" fill={`url(#${u}wd)`} stroke="#5E321D" strokeWidth="1.6"/>)}
    <g transform="rotate(-12 34 40)"><rect x="18" y="34" width="38" height="12" rx="6" fill="#E9A552" stroke="#B8702E" strokeWidth="1.6"/>{[26, 34, 42, 50].map((x) => <path key={x} d={`M${x} 37l4 6`} stroke="#FFE2B0" strokeWidth="2" strokeLinecap="round"/>)}</g>
    <ellipse cx="66" cy="42" rx="12" ry="9" fill="#D98F48" stroke="#9A5A24" strokeWidth="1.6"/><path d="M60 40Q66 36 72 40" stroke="#FFE2B0" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M22 84C22 70 46 66 50 84Z" fill="#F2B866" stroke="#B8712E" strokeWidth="1.6"/><path d="M30 76Q36 72 42 76" stroke="#FFE2B0" strokeWidth="1.8" fill="none"/>
    <path d="M56 84Q58 72 66 70Q74 72 78 84Z" fill="#E9A552" stroke="#B8702E" strokeWidth="1.6"/><circle cx="66" cy="77" r="1.4" fill="#FFF4D6"/><circle cx="71" cy="80" r="1.4" fill="#FFF4D6"/></g>,
  herbbox: (u) => <g>{dnShadow(48, 86, 40, 4)}
    {[[24, -12], [36, 6], [50, -4], [62, 10], [74, -8]].map(([x, r], i) => <g key={i}><path d={`M${x} 60Q${x + r * .3} 40 ${x + r * .6} 22`} stroke="#3E7A2E" strokeWidth="2" fill="none"/>{[0, 1, 2, 3].map((k) => <g key={k}>{dnLeaf(x + r * .15 * k, 54 - k * 9, -150 + r, .8, i % 2 ? '#5DB04A' : '#7CCB5A', '#2E6A2A')}{dnLeaf(x + r * .15 * k, 54 - k * 9, -30 + r, .8, i % 2 ? '#7CCB5A' : '#5DB04A', '#2E6A2A')}</g>)}</g>)}
    {[[30, 30], [66, 22]].map(([x, y], i) => <g key={'f' + i}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x + Math.cos(r * Math.PI / 180) * 3.6} cy={y + Math.sin(r * Math.PI / 180) * 3.6} rx="2.8" ry="2.8" fill="#fff" stroke="#E6D6E8" strokeWidth=".6"/>)}<circle cx={x} cy={y} r="2.2" fill="#FFC94A"/></g>)}
    <rect x="8" y="58" width="80" height="26" rx="5" fill={`url(#${u}tc)`} stroke="#9A3E24" strokeWidth="2"/><rect x="6" y="56" width="84" height="7" rx="3" fill="#E8805A" stroke="#9A3E24" strokeWidth="1.8"/>{dnHi('M14 68H40', 2, .45)}</g>,
  record: (u) => <g>{dnShadow(48, 90, 40, 4)}<rect x="8" y="58" width="80" height="28" rx="6" fill="#2F5BD6" stroke="#1D3FA8" strokeWidth="2"/>{[22, 34].map((x) => <circle key={x} cx={x} cy="74" r="3.6" fill="#FFC94A" stroke="#C77A12" strokeWidth="1.2"/>)}
    <rect x="6" y="44" width="84" height="18" rx="6" fill={`url(#${u}wd)`} stroke="#8E5030" strokeWidth="2"/>
    <ellipse cx="42" cy="51" rx="28" ry="8" fill="#241E28"/><ellipse cx="42" cy="51" rx="20" ry="5.6" fill="none" stroke="#4A4250" strokeWidth="1.2"/><ellipse cx="42" cy="51" rx="8" ry="2.6" fill="#FF8A3D"/>
    <path d="M78 46V40L60 50" stroke="#D9DEE8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/><circle cx="78" cy="46" r="3.4" fill="#9AA0AE"/>
    <g className="dn-steam"><path d="M66 30V16L76 13V27" stroke="#5C3A4A" strokeWidth="2.4" fill="none" strokeLinejoin="round"/><ellipse cx="63.5" cy="30" rx="3.6" ry="2.6" fill="#5C3A4A"/><ellipse cx="73.5" cy="27" rx="3.6" ry="2.6" fill="#5C3A4A"/></g></g>,
  lemontree: (u) => <g><path d="M48 66V40" stroke="#8E5030" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="48" cy="30" r="27" fill={`url(#${u}lt)`} stroke="#2E6A2A" strokeWidth="2"/>{[[34, 20, 9], [60, 18, 8], [50, 40, 9]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#7CCB5A" opacity=".55"/>)}
    {[[34, 34], [58, 28], [46, 16], [64, 42], [30, 22]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="5" ry="4" fill="#FFE04A" stroke="#D9A81E" strokeWidth="1.2"/><circle cx={x - 1.6} cy={y - 1.3} r="1.2" fill="#fff" opacity=".8"/></g>)}{DN_POT(u, 48, 92, 18)}</g>,
  vase: (u) => <g>{[[40, 14, -14, '#FF6B81'], [52, 10, 10, '#FFC94A'], [46, 6, 0, '#FF8A3D'], [60, 20, 22, '#FF6B81']].map(([x, y, r, c], i) => <g key={i}><path d={`M48 58Q${x - 2} ${y + 30} ${x} ${y + 8}`} stroke="#3E8A3A" strokeWidth="2.4" fill="none"/><path transform={`translate(${x} ${y + 8}) rotate(${r})`} d="M-6 0C-7-8-3-12 0-10C3-12 7-8 6 0C4 4-4 4-6 0Z" fill={c} stroke="#fff" strokeWidth="1"/></g>)}
    {dnLeaf(44, 50, -130, 1.3)}{dnLeaf(52, 48, -40, 1.2)}{dnShadow(48, 92, 20, 3.4)}
    <path d="M38 56H58V60C66 64 68 72 66 80C64 88 58 91 48 91C38 91 32 88 30 80C28 72 30 64 38 60Z" fill={`url(#${u}vs)`} stroke="#1D3FA8" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M32 74Q48 80 64 74" stroke="#DBEAFE" strokeWidth="2.4" fill="none"/>{dnHi('M36 66Q34 74 36 82', 3, .6)}</g>,
  cakestand: (u) => <g>{dnShadow(48, 92, 26, 4)}<path d="M40 90H56L52 74H44Z" fill="#E6DEEE" stroke="#9A8EAE" strokeWidth="1.6"/><ellipse cx="48" cy="74" rx="34" ry="6" fill="#FFFFFF" stroke="#9A8EAE" strokeWidth="1.8"/>
    <rect x="24" y="52" width="48" height="20" rx="4" fill="#F6D08A" stroke="#C99A4E" strokeWidth="1.4"/><path d="M24 60H72" stroke="#FFF6EA" strokeWidth="3"/><path d="M24 64H72" stroke="#E85A6A" strokeWidth="2"/><ellipse cx="48" cy="52" rx="24" ry="5" fill="#FFC2CC" stroke="#E0899A" strokeWidth="1.4"/>
    {[36, 48, 60].map((x) => <circle key={x} cx={x} cy="49" r="3.4" fill="#E8394F" stroke="#B81F35" strokeWidth="1"/>)}
    <path d="M14 74C14 30 82 30 82 74" fill="rgba(220,236,255,.28)" stroke="#BFD3FF" strokeWidth="2"/><circle cx="48" cy="28" r="4" fill="#E6DEEE" stroke="#9A8EAE" strokeWidth="1.4"/>{dnHi('M22 60C22 46 28 38 38 34', 3.6, .85)}</g>,
};
const DN_DECOR_DEFS = (u) => <defs>
  {dnGrad(u + 'tc', [[0, '#F29A6E'], [1, '#C25A3A']])}
  {dnRad(u + 'gl', [[0, 'rgba(255,214,140,.65)'], [1, 'rgba(255,214,140,0)']], .5, .5, .5)}
  {dnGrad(u + 'lp', [[0, '#FFB47A'], [1, '#FF8A3D']])}
  {dnRad(u + 'cf', [[0, '#FFFFFF'], [1, '#FFF1E2']])}
  {dnGrad(u + 'cb', [[0, '#3A4A44'], [1, '#26332E']])}
  {dnGrad(u + 'wd', [[0, '#E7B27E'], [1, '#B87444']])}
  {dnRad(u + 'lt', [[0, '#8FD86A'], [1, '#3E8A3A']])}
  {dnGrad(u + 'vs', [[0, '#7E9BFF'], [1, '#2F5BD6']])}
</defs>;
const DINER_DECOR = [['monstera','Monstera'],['lamp','Pendant lamp'],['clock','Spoon clock'],['chalkboard','Specials board'],['rug','Round rug'],['lights','String lights'],['breadshelf','Bread shelf'],['herbbox','Herb box'],['record','Record player'],['lemontree','Lemon tree'],['vase','Tulip vase'],['cakestand','Cake stand']];
const DinerDecor = ({ id = 'monstera', size = 96, style }) => { const u = dnUid('dc'); return <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true" style={{ display:'block', overflow:'visible', ...style }}>{DN_DECOR_DEFS(u)}{DN_DECOR[id](u)}</svg>; };

Object.assign(window, { DinerStation, DinerTable, DinerChair, DinerDecor, DINER_STATIONS, DINER_SETS, DINER_DECOR });
