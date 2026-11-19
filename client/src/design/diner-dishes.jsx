// Chef's Diner · dish icons (96 viewBox) and game UI icons (48 viewBox). Light from top-left, coloured outlines, plum contact shadow.
const dnUid = (p) => (p || 'd') + React.useId().replace(/[^a-zA-Z0-9]/g, '');
const DN_SH = '#5C2840';

const dnPlate = (u) => <g>
  <ellipse cx="48" cy="83" rx="37" ry="7" fill={DN_SH} opacity=".18"/>
  <ellipse cx="48" cy="70" rx="42" ry="16" fill="#E2CBB2"/>
  <ellipse cx="48" cy="67" rx="42" ry="16" fill={`url(#${u}pl)`} stroke="#D2B596" strokeWidth="1.6"/>
  <ellipse cx="48" cy="67" rx="30" ry="10.5" fill="#FFFDF8" stroke="#EBDCC9" strokeWidth="1.2"/>
  <path d="M13 63Q22 53.5 42 51.6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".9"/>
</g>;
const dnBowlBack = (inside) => <ellipse cx="48" cy="50" rx="36" ry="12" fill={inside}/>;
const dnBowlFront = (u, line) => <g>
  <path d="M12 50C12 73 27 85 48 85C69 85 84 73 84 50A36 12 0 0 1 12 50Z" fill={`url(#${u}bw)`} stroke={line} strokeWidth="1.8" strokeLinejoin="round"/>
  <path d="M16 55Q48 68 80 55" stroke="#fff" strokeWidth="2" fill="none" opacity=".45" strokeLinecap="round"/>
  <path d="M19 62Q22 74 32 79" stroke="#fff" strokeWidth="3.2" fill="none" opacity=".4" strokeLinecap="round"/>
  <ellipse cx="48" cy="50" rx="36" ry="12" fill="none" stroke={line} strokeWidth="1.8"/>
</g>;
const dnBowlShadow = <ellipse cx="48" cy="87" rx="30" ry="6" fill={DN_SH} opacity=".2"/>;
const dnSteam = (xs, y = 30) => <g className="dn-steam">{xs.map((x, i) => <path key={i} d={`M${x} ${y}Q${x - 5} ${y - 7} ${x} ${y - 14}Q${x + 5} ${y - 21} ${x} ${y - 28}`} stroke="#fff" strokeWidth="3.6" strokeLinecap="round" fill="none" opacity=".85" style={{ animationDelay: (i * -.7) + 's' }}/>)}</g>;
const dnLeaf = (x, y, r, s = 1, c = '#4FA35A', l = '#2E7A3E') => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C3-7 11-8 14-6C12 1 5 3 0 0Z" fill={c} stroke={l} strokeWidth="1.1" strokeLinejoin="round"/><path d="M1 -.5Q7-3 12-5.5" stroke={l} strokeWidth=".8" fill="none"/></g>;
const dnGrad = (id, stops, x2 = 0, y2 = 1) => <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c}/>)}</linearGradient>;
const dnRad = (id, stops, cx = .35, cy = .3, r = .8) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c}/>)}</radialGradient>;

const DN_DISH_DRAW = {
  pasta: (u) => <g>{dnPlate(u)}
    <ellipse cx="48" cy="60" rx="25" ry="12.5" fill="#E9AE3E" stroke="#C88A22" strokeWidth="1.4"/>
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${25 + i * 2} ${63 - i * 1.2}Q${35 + i} ${49 + i * 1.6} ${47} ${58 - i}T${71 - i * 2} ${57 + i * .6}`} stroke={i % 2 ? '#FFE08A' : '#F6C453'} strokeWidth="2.6" fill="none" strokeLinecap="round"/>)}
    <path d="M35 54C35 46 43 43 49 44C58 45 62 50 60 56C58 61 50 62 44 61C39 60 35 58 35 54Z" fill={`url(#${u}sa)`} stroke="#B8361E" strokeWidth="1.3"/>
    <circle cx="44" cy="52" r="5" fill="#A8432C" stroke="#7A2A18" strokeWidth="1"/><circle cx="54" cy="55" r="4.4" fill="#A8432C" stroke="#7A2A18" strokeWidth="1"/>
    <ellipse cx="42.5" cy="50.5" rx="1.8" ry="1.1" fill="#fff" opacity=".7"/><ellipse cx="52.6" cy="53.3" rx="1.6" ry="1" fill="#fff" opacity=".7"/>
    {dnLeaf(50, 47, -18, 1.1)}
    {[[38, 58], [58, 50], [47, 57], [41, 46]].map(([x, y], i) => <rect key={i} x={x} y={y} width="2.6" height="2.6" rx=".6" fill="#FFF8E0" transform={`rotate(${i * 30} ${x} ${y})`}/>)}
  </g>,
  burger: (u) => <g>{dnPlate(u)}
    <rect x="24" y="57" width="48" height="11" rx="5.5" fill="#E9A24E" stroke="#B86E2A" strokeWidth="1.5"/>
    <rect x="21" y="49" width="54" height="11" rx="5.5" fill={`url(#${u}pt)`} stroke="#4E2412" strokeWidth="1.5"/>
    <path d="M26 52H70" stroke="#9A5A34" strokeWidth="1.4" strokeLinecap="round" opacity=".7"/>
    <path d="M21 49H75L73 53.5L65 53L61 60.5L57 53L38 54L33 58.5L29.5 53L21 53.5Z" fill="#FFC93C" stroke="#E39A1B" strokeWidth="1.3" strokeLinejoin="round"/>
    <rect x="25" y="43" width="46" height="6" rx="3" fill="#E8513A" stroke="#B8361E" strokeWidth="1.2"/>
    <path d="M19 47Q23 42.5 27 47Q31 42.5 35 47Q39 42.5 43 47Q47 42.5 51 47Q55 42.5 59 47Q63 42.5 67 47Q71 42.5 77 47L76 50.5H20Z" fill="#7CCB5A" stroke="#4E9A38" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M21 45C21 27 35 19 48 19C61 19 75 27 75 45Z" fill={`url(#${u}bn)`} stroke="#B86E2A" strokeWidth="1.6" strokeLinejoin="round"/>
    <ellipse cx="37" cy="28" rx="8.5" ry="3.6" fill="#fff" opacity=".5" transform="rotate(-18 37 28)"/>
    {[[44, 26, -20], [54, 24, 15], [60, 31, 30], [48, 33, -5], [38, 36, -30], [64, 38, 20]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="2.2" ry="1.2" fill="#FFF4D6" stroke="#E3B47A" strokeWidth=".6" transform={`rotate(${r} ${x} ${y})`}/>)}
  </g>,
  pancakes: (u) => <g>{dnPlate(u)}
    {[0, 1, 2].map((k) => { const y = 64 - k * 8.5; return <g key={k}><ellipse cx="48" cy={y} rx="30" ry="9.5" fill="#C27536" stroke="#9A5524" strokeWidth="1.3"/><ellipse cx="48" cy={y - 4.5} rx="30" ry="9.5" fill={k === 2 ? `url(#${u}pc)` : '#EFAE5C'} stroke="#B8712E" strokeWidth="1.3"/></g>; })}
    <path d="M28 43C30 38 40 36 50 37C61 38 68 41 67 45C66 47 62 46 61 49C60 54 57 54 56.5 49C56 46 50 47 46 48C42 49 41 55 38.5 55C36 55 37 49 34 48C30 47 27 46 28 43Z" fill="#B8571C" opacity=".92"/>
    <path d="M33 42Q42 38.5 53 39.5" stroke="#FFD08A" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".8"/>
    <rect x="42" y="33" width="13" height="8" rx="2.4" fill="#FFE9A0" stroke="#E3B44A" strokeWidth="1.1" transform="rotate(-8 48 37)"/>
    <rect x="44" y="34" width="5" height="2" rx="1" fill="#fff" opacity=".8" transform="rotate(-8 48 37)"/>
    {[[66, 66], [71, 61], [27, 67]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="3.6" fill="#4B5FB8" stroke="#2E3F8A" strokeWidth="1"/><circle cx={x - 1.1} cy={y - 1.2} r="1" fill="#fff" opacity=".8"/></g>)}
  </g>,
  soup: (u) => <g>{dnBowlShadow}{dnBowlBack('#9A3E24')}
    <ellipse cx="48" cy="52" rx="32" ry="9.6" fill={`url(#${u}sp)`}/>
    <path d="M36 52Q42 46 50 50Q57 54 62 49" stroke="#FFF6E8" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9"/>
    {[[30, 51], [64, 54], [44, 56]].map(([x, y], i) => <rect key={i} x={x} y={y} width="5" height="5" rx="1.2" fill="#E9B467" stroke="#B07A34" strokeWidth=".8" transform={`rotate(${i * 25} ${x} ${y})`}/>)}
    {[[54, 47], [40, 49], [58, 52]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.3" fill="#3E8A3A"/>)}
    {dnBowlFront(u, '#9A3E24')}{dnSteam([38, 48, 58], 38)}
  </g>,
  salad: (u) => <g>{dnBowlShadow}{dnBowlBack('#2F7D5B')}
    {[[30, 44, -30, '#4E9A38'], [62, 42, 30, '#4E9A38'], [40, 38, -10, '#7CCB5A'], [55, 37, 15, '#6BBF4E'], [48, 34, 0, '#8FD86A'], [34, 48, -40, '#6BBF4E'], [64, 48, 40, '#7CCB5A']].map(([x, y, r, c], i) =>
      <ellipse key={i} cx={x} cy={y} rx="12" ry="8" fill={c} stroke="#3A7A2A" strokeWidth="1.2" transform={`rotate(${r} ${x} ${y})`}/>)}
    {[[38, 44], [57, 46], [47, 40]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="5.2" fill="#E8513A" stroke="#B8361E" strokeWidth="1.1"/><circle cx={x - 1.6} cy={y - 1.8} r="1.4" fill="#fff" opacity=".75"/></g>)}
    {[[29, 48], [66, 44]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="5" fill="#C9EBA2" stroke="#6FA84E" strokeWidth="1.4"/><circle cx={x} cy={y} r="2" fill="#EAF7D6"/></g>)}
    {[[50, 47], [43, 49]].map(([x, y], i) => <rect key={i} x={x} y={y} width="5" height="5" rx="1" fill="#FFFDF4" stroke="#DCCFB4" strokeWidth=".8"/>)}
    {dnBowlFront(u, '#2F7D5B')}
  </g>,
  pizza: (u) => <g>
    <ellipse cx="48" cy="83" rx="38" ry="7" fill={DN_SH} opacity=".18"/>
    <rect x="76" y="58" width="18" height="8" rx="4" fill="#A86A3C" stroke="#7A4524" strokeWidth="1.3"/>
    <ellipse cx="46" cy="69" rx="40" ry="16" fill="#9A5A34"/><ellipse cx="46" cy="66" rx="40" ry="16" fill={`url(#${u}wd)`} stroke="#7A4524" strokeWidth="1.5"/>
    <ellipse cx="46" cy="61" rx="35" ry="14" fill="#C98340"/><ellipse cx="46" cy="59" rx="35" ry="14" fill={`url(#${u}cr)`} stroke="#A8642A" strokeWidth="1.4"/>
    <ellipse cx="46" cy="59" rx="29" ry="10.8" fill="#D9442B"/>
    <path d="M22 58C26 51 34 50 40 52C44 49 54 49 58 52C64 50 70 54 70 59C68 64 60 66 54 65C48 68 38 67 34 65C27 65 21 62 22 58Z" fill="#FFD970" stroke="#EAB43A" strokeWidth="1"/>
    {[[34, 57], [50, 54], [58, 61], [42, 63], [62, 55]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="5" ry="3.6" fill="#B8331F" stroke="#86200F" strokeWidth=".9"/><ellipse cx={x - 1.4} cy={y - 1.2} rx="1.5" ry=".8" fill="#fff" opacity=".6"/></g>)}
    {dnLeaf(44, 57, -30, .8)}{dnLeaf(54, 60, 20, .7)}
    <path d="M46 59L46 48.5M46 59L70 57M46 59L28 66" stroke="#B8331F" strokeWidth=".9" opacity=".5"/>
    <path d="M16 56Q24 47 42 45" stroke="#FFE9B8" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8"/>
  </g>,
  sushi: (u) => <g>
    <ellipse cx="48" cy="82" rx="40" ry="6" fill={DN_SH} opacity=".2"/>
    <rect x="16" y="72" width="8" height="8" rx="2" fill="#8E5030"/><rect x="72" y="72" width="8" height="8" rx="2" fill="#8E5030"/>
    <rect x="8" y="60" width="80" height="14" rx="5" fill="#C98854" stroke="#8E5030" strokeWidth="1.4"/>
    <rect x="8" y="48" width="80" height="18" rx="6" fill={`url(#${u}wd)`} stroke="#8E5030" strokeWidth="1.4"/>
    <path d="M14 52H56" stroke="#FFE3C2" strokeWidth="1.6" strokeLinecap="round" opacity=".8"/>
    {[[28, 52], [50, 50]].map(([x, y], i) => <g key={i}>
      <ellipse cx={x} cy={y + 3} rx="12" ry="6.5" fill="#FFFDF6" stroke="#DCCFB8" strokeWidth="1.2"/>
      <path d={`M${x - 13} ${y}C${x - 12} ${y - 7} ${x + 10} ${y - 9} ${x + 14} ${y - 2}C${x + 12} ${y + 2} ${x - 8} ${y + 3} ${x - 13} ${y}Z`} fill={`url(#${u}sm)`} stroke="#D9623A" strokeWidth="1.2"/>
      {[-6, 0, 6].map((d) => <path key={d} d={`M${x + d - 2} ${y - 5}Q${x + d + 1} ${y - 1} ${x + d - 1} ${y + 1.5}`} stroke="#FFD6C2" strokeWidth="1.2" fill="none"/>)}
    </g>)}
    <ellipse cx="72" cy="50" rx="10" ry="5" fill="#26362F"/><rect x="62" y="50" width="20" height="9" fill="#26362F"/><ellipse cx="72" cy="59" rx="10" ry="5" fill="#1C2925"/>
    <ellipse cx="72" cy="50" rx="10" ry="5" fill="#26362F" stroke="#14201B" strokeWidth="1.2"/><ellipse cx="72" cy="50" rx="7.6" ry="3.7" fill="#FFFDF6"/><ellipse cx="72" cy="50" rx="3.4" ry="1.9" fill="#FF8A5C"/><circle cx="74.5" cy="49" r="1.2" fill="#7CCB5A"/>
    <path d="M16 62Q19 58 23 61Q20 64 16 62Z" fill="#9BD35A" stroke="#6FA84E" strokeWidth=".8"/>
  </g>,
  curry: (u) => <g>{dnPlate(u)}
    <path d="M20 64C20 54 30 50 40 52C50 50 72 52 74 60C76 68 62 74 48 74C34 74 20 72 20 64Z" fill={`url(#${u}cu)`} stroke="#B8711E" strokeWidth="1.3"/>
    <path d="M22 58C22 42 32 36 40 36C50 36 58 44 56 58C52 63 28 64 22 58Z" fill={`url(#${u}rc)`} stroke="#D8CDB8" strokeWidth="1.3"/>
    {[[30, 46], [36, 42], [44, 45], [33, 52], [42, 52], [49, 50], [38, 48]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="2" ry="1" fill="#fff" stroke="#E6DCCB" strokeWidth=".5" transform={`rotate(${i * 40} ${x} ${y})`}/>)}
    {[[62, 62, '#F2C45A', '#C89A2E'], [54, 68, '#F07A2E', '#B8501A'], [68, 67, '#F2C45A', '#C89A2E'], [44, 69, '#F07A2E', '#B8501A']].map(([x, y, c, l], i) => <rect key={i} x={x - 3.5} y={y - 3} width="7" height="6" rx="2" fill={c} stroke={l} strokeWidth="1" transform={`rotate(${i * 22} ${x} ${y})`}/>)}
    {dnLeaf(58, 58, -40, .7)}{dnLeaf(36, 40, 10, .6)}
  </g>,
  cake: (u) => <g>{dnPlate(u)}
    <path d="M18 52L74 55L74 70L18 66Z" fill="#F6D08A" stroke="#C99A4E" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M18 57L74 60M18 61.5L74 64.5" stroke="#FFF6EA" strokeWidth="3"/><path d="M18 59.3L74 62.3" stroke="#E85A6A" strokeWidth="2"/>
    <path d="M74 55L70 38L70 53L74 70Z" fill="#FFC2CC" stroke="#E0899A" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M18 52L70 38L74 55Z" fill={`url(#${u}fr)`} stroke="#E0899A" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M22 52Q24 56 26 52.4Q29 57 31 53M40 54Q42 58 44 54.5Q47 58.6 49 55" stroke="#FFD6DE" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
    <path d="M54 39C56 34 64 34 66 38C68 43 60 47 58 46C55 45 53 42 54 39Z" fill="#FFFDF6" stroke="#E6D6C2" strokeWidth="1"/>
    <path d="M58 33C55 30 56 25 60 24C64 23 67 26 66 30C65 34 61 36 58 33Z" fill="#E8394F" stroke="#B81F35" strokeWidth="1.2"/>
    <path d="M59 24Q61 20 64 22" stroke="#4E9A38" strokeWidth="2" fill="none" strokeLinecap="round"/>
    {[[59, 28], [63, 27], [61, 31]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r=".7" fill="#FFE49A"/>)}
    <path d="M28 49L58 41" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7"/>
  </g>,
  tacos: (u) => <g>{dnPlate(u)}
    {[[35, 60, -6], [61, 63, 6]].map(([x, y, r], i) => <g key={i} transform={`rotate(${r} ${x} ${y})`}>
      <path d={`M${x - 19} ${y - 6}A19 7 0 0 1 ${x + 19} ${y - 6}`} fill="#E8B04E" stroke="#B8802A" strokeWidth="1.2"/>
      <path d={`M${x - 18} ${y - 7}Q${x - 13} ${y - 15} ${x - 6} ${y - 10}Q${x} ${y - 17} ${x + 6} ${y - 10}Q${x + 13} ${y - 15} ${x + 18} ${y - 7}Z`} fill="#7CCB5A" stroke="#4E9A38" strokeWidth="1.2" strokeLinejoin="round"/>
      {[[-10, -9], [-2, -11], [7, -10], [12, -8]].map(([dx, dy], k) => <circle key={k} cx={x + dx} cy={y + dy} r="2.6" fill={k % 2 ? '#E8513A' : '#8E4A2A'}/>)}
      {[[-6, -12], [3, -13], [10, -11]].map(([dx, dy], k) => <path key={k} d={`M${x + dx} ${y + dy}l3 -2`} stroke="#FFD84A" strokeWidth="1.8" strokeLinecap="round"/>)}
      <path d={`M${x - 19} ${y - 6}C${x - 19} ${y + 12} ${x + 19} ${y + 12} ${x + 19} ${y - 6}Z`} fill={`url(#${u}tc)`} stroke="#B8802A" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d={`M${x - 14} ${y - 2}Q${x - 10} ${y + 6} ${x - 3} ${y + 7}`} stroke="#FFF0C2" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8"/>
    </g>)}
    <path d="M72 46L84 52L74 56Z" fill="#9BD35A" stroke="#5E9A2E" strokeWidth="1.2" strokeLinejoin="round"/>
  </g>,
  ramen: (u) => <g>{dnBowlShadow}{dnBowlBack('#14286E')}
    <rect x="58" y="30" width="16" height="22" rx="2" fill="#1C2925" stroke="#0E1612" strokeWidth="1.1" transform="rotate(10 66 41)"/>
    <ellipse cx="48" cy="52" rx="32" ry="9.6" fill={`url(#${u}br)`}/>
    {[0, 1, 2].map((i) => <path key={i} d={`M${24 + i * 4} ${53 + i}Q32 ${47 + i} 40 ${53 + i}T56 ${53 + i}`} stroke="#FFE7A0" strokeWidth="2.4" fill="none" strokeLinecap="round"/>)}
    <ellipse cx="60" cy="51" rx="9" ry="6.5" fill="#FFFDF6" stroke="#DCCFB8" strokeWidth="1.1"/><ellipse cx="60" cy="51" rx="4.6" ry="3.4" fill={`url(#${u}yk)`}/>
    <ellipse cx="38" cy="48" rx="8" ry="5" fill="#F2B0A0" stroke="#C47A66" strokeWidth="1.1"/><path d="M35 48Q38 45.5 41 48Q38 50 36.5 48.5" stroke="#C47A66" strokeWidth="1" fill="none"/>
    {[[46, 46], [52, 56], [30, 54], [68, 55]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="2.2" fill="none" stroke="#5DB04A" strokeWidth="1.6"/></g>)}
    {dnBowlFront(u, '#14286E')}
    <path d="M22 66Q30 62 38 66T54 66T70 66" stroke="#DBEAFE" strokeWidth="2" fill="none" opacity=".8"/>
    <path d="M60 22L88 46M66 20L91 42" stroke="#C98854" strokeWidth="3.4" strokeLinecap="round"/><path d="M60 22L88 46M66 20L91 42" stroke="#E7B27E" strokeWidth="1.4" strokeLinecap="round"/>
    {dnSteam([36, 48], 36)}
  </g>,
  smoothie: (u) => <g>
    <ellipse cx="48" cy="86" rx="24" ry="5" fill={DN_SH} opacity=".2"/>
    <ellipse cx="48" cy="82" rx="22" ry="5.5" fill="#C98854" stroke="#8E5030" strokeWidth="1.2"/>
    <path d="M56 6L50 40" stroke="#fff" strokeWidth="6" strokeLinecap="round"/><path d="M56 6L50 40" stroke="#FF8A3D" strokeWidth="6" strokeLinecap="round" strokeDasharray="4 4"/>
    <path d="M28 30L68 30L63 79Q48 84 33 79Z" fill={`url(#${u}sh)`} stroke="#D9445E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M33 36L37 75" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".55"/>
    <path d="M26 31C24 24 30 20 35 22C37 16 46 15 49 20C53 15 62 17 63 23C69 22 72 28 69 31Z" fill="#FFFDF8" stroke="#E6D6C2" strokeWidth="1.2"/>
    <path d="M32 24Q38 21 44 23" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M66 34C62 32 62 26 66 24C70 22 75 25 74 30C73 34 69 35 66 34Z" fill="#E8394F" stroke="#B81F35" strokeWidth="1.2"/>
    <path d="M67 24Q68 20 72 21" stroke="#4E9A38" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M31 50Q48 54 65 50" stroke="#FFD6DE" strokeWidth="1.6" fill="none" opacity=".7"/>
  </g>,
  cloche: (u) => <g>{dnPlate(u)}
    <path d="M17 64C17 38 31 27 48 27C65 27 79 38 79 64Z" fill={`url(#${u}cl)`} stroke="#B8803E" strokeWidth="1.8" strokeLinejoin="round"/>
    <rect x="15" y="61" width="66" height="6" rx="3" fill="#E2A65E" stroke="#B8803E" strokeWidth="1.4"/>
    <circle cx="48" cy="25" r="5.5" fill="#F2C47E" stroke="#B8803E" strokeWidth="1.6"/>
    <path d="M27 53C27 42 33 35 42 32.5" stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round" opacity=".85"/>
    <path d="M72 30l1.6 4.2 4.2 1.6-4.2 1.6L72 41.6l-1.6-4.2-4.2-1.6 4.2-1.6Z" fill="#FFE49A"/>
  </g>,
};
const DN_DISH_DEFS = (u, bw) => <defs>
  {dnRad(u + 'pl', [[0, '#FFFFFF'], [.6, '#FBF3E9'], [1, '#EBD8C3']], .4, .3, .9)}
  {dnGrad(u + 'bw', [[0, bw[0]], [1, bw[1]]])}
  {dnRad(u + 'sa', [[0, '#FF8A62'], [1, '#D9442B']])}
  {dnGrad(u + 'pt', [[0, '#8E4A2A'], [1, '#5E2E16']])}
  {dnRad(u + 'bn', [[0, '#FFD59A'], [.6, '#F0A456'], [1, '#D98638']], .35, .25, .9)}
  {dnRad(u + 'pc', [[0, '#FFD38A'], [1, '#EBA352']])}
  {dnRad(u + 'sp', [[0, '#FFC06A'], [1, '#E9822E']])}
  {dnGrad(u + 'wd', [[0, '#E7B27E'], [1, '#C98854']])}
  {dnRad(u + 'cr', [[0, '#F7C27A'], [1, '#D98F48']])}
  {dnGrad(u + 'sm', [[0, '#FFB08A'], [1, '#FF7A4A']])}
  {dnRad(u + 'cu', [[0, '#F7BE4E'], [1, '#D98A1E']])}
  {dnRad(u + 'rc', [[0, '#FFFFFF'], [1, '#EFE7DA']])}
  {dnGrad(u + 'fr', [[0, '#FFE3E8'], [1, '#FFC2CC']], 1, 1)}
  {dnGrad(u + 'tc', [[0, '#FFD478'], [1, '#E3A040']])}
  {dnRad(u + 'br', [[0, '#FBDDA8'], [1, '#E8B068']])}
  {dnRad(u + 'yk', [[0, '#FFB347'], [1, '#F07A12']])}
  {dnGrad(u + 'sh', [[0, '#FFB3C8'], [1, '#FF6B8A']])}
  {dnRad(u + 'cl', [[0, '#FFF8EC'], [.55, '#F6D3A4'], [1, '#D9A060']], .35, .25, .9)}
</defs>;
const DN_BOWL = { soup:['#FFB089', '#D9694A'], salad:['#CFF3E0', '#5DB592'], ramen:['#7E9BFF', '#1D4ED8'] };
const DINER_DISHES = [['pasta','Pasta'],['burger','Burger'],['pancakes','Pancakes'],['soup','Soup'],['salad','Salad'],['pizza','Pizza'],['sushi','Sushi'],['curry','Curry'],['cake','Cake'],['tacos','Tacos'],['ramen','Ramen'],['smoothie','Smoothie']];

const DinerDish = ({ id = 'pasta', size = 64, locked, style }) => {
  const u = dnUid('ds');
  const bw = DN_BOWL[id] || ['#fff', '#eee'];
  return <svg className="dn-dish" width={size} height={size} viewBox="0 0 96 96" aria-hidden="true" style={{ display:'block', overflow:'visible', filter: locked ? 'brightness(0) opacity(.22)' : undefined, ...style }}>
    {DN_DISH_DEFS(u, bw)}{(DN_DISH_DRAW[id] || DN_DISH_DRAW.pasta)(u)}
  </svg>;
};

// UI icons · 48 viewBox · chunky, glossy, 2px coloured outline
const DN_ICON = {
  coin: (u) => <g><circle cx="24" cy="26.5" r="18" fill="#C77A12"/><circle cx="24" cy="24" r="18" fill={`url(#${u}c)`} stroke="#C77A12" strokeWidth="2"/><circle cx="24" cy="24" r="12.5" fill="none" stroke="#FFF3C2" strokeWidth="1.8" opacity=".8"/>
    <path d="M17 26C14 26 13.5 21 17 20.5C17.5 16.5 22 15.5 24 18C26 15.5 30.5 16.5 31 20.5C34.5 21 34 26 31 26V30H17Z" fill="#E39A1B" opacity=".9"/><path d="M12 16Q16 10 24 9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".85"/></g>,
  star: (u) => <g><path d="M24 5L29.4 16.6L42 18.2L32.6 26.8L35.2 39.4L24 33.2L12.8 39.4L15.4 26.8L6 18.2L18.6 16.6Z" fill={`url(#${u}s)`} stroke="#D9621C" strokeWidth="2.2" strokeLinejoin="round"/><path d="M17 20Q20 15 24 12" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".8"/></g>,
  gear: (u) => <g><path d="M21 4H27L28 9.5L32.6 11.4L37.2 8.2L41.4 12.4L38.2 17L40.1 21.6L45.6 22.6V28.6L40.1 29.6L38.2 34.2L41.4 38.8L37.2 43L32.6 39.8L28 41.7L27 47.2H21L20 41.7L15.4 39.8L10.8 43L6.6 38.8L9.8 34.2L7.9 29.6L2.4 28.6V22.6L7.9 21.6L9.8 17L6.6 12.4L10.8 8.2L15.4 11.4L20 9.5Z" fill={`url(#${u}g)`} stroke="#5C3A4A" strokeWidth="2" strokeLinejoin="round" transform="translate(0 -1.6)"/><circle cx="24" cy="24" r="6.5" fill="#FFF8EF" stroke="#5C3A4A" strokeWidth="2"/></g>,
  book: (u) => <g><rect x="9" y="8" width="30" height="34" rx="5" fill="#D9621C"/><rect x="9" y="6" width="30" height="33" rx="5" fill={`url(#${u}b)`} stroke="#B8501A" strokeWidth="2"/><rect x="13" y="36" width="26" height="6" rx="2" fill="#FFF8EF" stroke="#B8501A" strokeWidth="1.6"/><path d="M30 6V20L33.5 17L37 20V6" fill="#2F5BD6" stroke="#1D3FA8" strokeWidth="1.6" strokeLinejoin="round"/><path d="M17 17C15 17 14.6 13.6 17 13.3C17.4 10.6 20.4 10 21.7 11.7C23 10 26 10.6 26.4 13.3C28.8 13.6 28.4 17 26.4 17V20H17Z" fill="#FFF8EF"/></g>,
  decor: (u) => <g><rect x="6" y="20" width="36" height="16" rx="7" fill={`url(#${u}d)`} stroke="#2F8A66" strokeWidth="2"/><rect x="11" y="12" width="26" height="14" rx="6" fill="#BFEBD8" stroke="#2F8A66" strokeWidth="2"/><rect x="4" y="22" width="9" height="14" rx="4.5" fill="#7FCFAE" stroke="#2F8A66" strokeWidth="2"/><rect x="35" y="22" width="9" height="14" rx="4.5" fill="#7FCFAE" stroke="#2F8A66" strokeWidth="2"/><path d="M10 36V41M38 36V41" stroke="#9A5A34" strokeWidth="3" strokeLinecap="round"/><path d="M15 16Q20 14 26 14.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".85"/></g>,
  hat: (u) => <g><path d="M13 27C6 27 5 16 13 15C14 7 23 5 26 11C30 5 40 8 38 16C45 18 43 28 36 27V36H13Z" fill={`url(#${u}h)`} stroke="#C9A383" strokeWidth="2" strokeLinejoin="round"/><rect x="12" y="33" width="25" height="7" rx="2.5" fill="#FF8A3D" stroke="#D9621C" strokeWidth="1.8"/><path d="M16 16Q18 11 23 11" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none"/></g>,
  heart: (u) => <g><path d="M24 41C10 32 4 23 8 15C11 9 19 8 24 14C29 8 37 9 40 15C44 23 38 32 24 41Z" fill={`url(#${u}r)`} stroke="#C2344F" strokeWidth="2.2" strokeLinejoin="round"/><ellipse cx="15" cy="17" rx="3.6" ry="2.2" fill="#fff" opacity=".8" transform="rotate(-35 15 17)"/></g>,
  lock: (u) => <g><path d="M15 21V15C15 9.5 19 6 24 6C29 6 33 9.5 33 15V21" stroke="#8A6070" strokeWidth="4.4" fill="none"/><rect x="10" y="19" width="28" height="23" rx="6" fill={`url(#${u}l)`} stroke="#5C3A4A" strokeWidth="2"/><circle cx="24" cy="29" r="3.4" fill="#5C3A4A"/><rect x="22.6" y="30" width="2.8" height="6" rx="1.4" fill="#5C3A4A"/></g>,
  clock: (u) => <g><circle cx="24" cy="25" r="18" fill="#D9621C"/><circle cx="24" cy="23.5" r="18" fill="#FF8A3D" stroke="#D9621C" strokeWidth="2"/><circle cx="24" cy="23.5" r="13" fill="#FFF8EF"/><path d="M24 15V24L30 27" stroke="#3A2430" strokeWidth="3" strokeLinecap="round" fill="none"/></g>,
  pot: (u) => <g>{[17, 24, 31].map((x, i) => <path key={i} className="dn-steam" style={{ animationDelay: i * -.6 + 's' }} d={`M${x} 14Q${x - 3} 10 ${x} 6Q${x + 3} 2 ${x} -1`} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none"/>)}<rect x="4" y="22" width="8" height="5" rx="2.5" fill="#8A3A10"/><rect x="36" y="22" width="8" height="5" rx="2.5" fill="#8A3A10"/><path d="M9 19H39V33C39 39 34 42 28 42H20C14 42 9 39 9 33Z" fill={`url(#${u}p)`} stroke="#8A3A10" strokeWidth="2" strokeLinejoin="round"/><rect x="7" y="16" width="34" height="6" rx="3" fill="#FFB47A" stroke="#8A3A10" strokeWidth="2"/><path d="M14 27Q14 34 18 37" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".6"/></g>,
  check: (u) => <g><circle cx="24" cy="24" r="18" fill="#3E9C76" stroke="#1F6B4E" strokeWidth="2"/><path d="M15 24.5L21.5 31L33 18" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></g>,
  close: () => <g><path d="M15 15L33 33M33 15L15 33" stroke="#5C3A4A" strokeWidth="4.4" strokeLinecap="round"/></g>,
  crown: (u) => <g><path d="M7 36L5 15L16 23L24 9L32 23L43 15L41 36Z" fill={`url(#${u}cw)`} stroke="#C77A12" strokeWidth="2.2" strokeLinejoin="round"/><rect x="7" y="34" width="34" height="6" rx="2.5" fill="#E39A1B" stroke="#C77A12" strokeWidth="1.8"/><circle cx="24" cy="27" r="3.4" fill="#FF6B81" stroke="#D9445E" strokeWidth="1.2"/></g>,
  plus: () => <g><path d="M24 13V35M13 24H35" stroke="#fff" strokeWidth="5.4" strokeLinecap="round"/></g>,
  guests: (u) => <g><path d="M8 40C8 26 13 20 19 20C25 20 30 26 30 40Z" fill="#FFB47A" stroke="#D9621C" strokeWidth="2"/><path d="M20 41C20 25 26 18 32 18C38 18 43 25 43 41Z" fill={`url(#${u}gu)`} stroke="#3E9C76" strokeWidth="2"/><circle cx="17" cy="29" r="1.8" fill="#3A2430"/><circle cx="23" cy="29" r="1.8" fill="#3A2430"/><circle cx="29" cy="28" r="2" fill="#3A2430"/><circle cx="36" cy="28" r="2" fill="#3A2430"/><path d="M30 33Q32.5 35.5 35 33" stroke="#3A2430" strokeWidth="1.6" fill="none" strokeLinecap="round"/><path d="M33 9l1.5 3.8 3.8 1.5-3.8 1.5L33 19.6l-1.5-3.8-3.8-1.5 3.8-1.5Z" fill="#FF6B81"/></g>,
};
const DN_ICON_DEFS = (u) => <defs>
  {dnRad(u + 'c', [[0, '#FFF0B0'], [.5, '#FFC94A'], [1, '#E8971B']], .35, .3, .85)}
  {dnRad(u + 's', [[0, '#FFD08A'], [1, '#FF8A3D']])}
  {dnGrad(u + 'g', [[0, '#FFF8EF'], [1, '#E7CDB2']])}
  {dnGrad(u + 'b', [[0, '#FFB47A'], [1, '#FF8A3D']])}
  {dnGrad(u + 'd', [[0, '#9EDBC0'], [1, '#5DB592']])}
  {dnGrad(u + 'h', [[0, '#FFFFFF'], [1, '#F2E2D0']])}
  {dnRad(u + 'r', [[0, '#FF9AAA'], [1, '#FF4F6B']])}
  {dnGrad(u + 'l', [[0, '#EFE3E7'], [1, '#C7A9B4']])}
  {dnGrad(u + 'p', [[0, '#FFA45E'], [1, '#D9621C']])}
  {dnGrad(u + 'cw', [[0, '#FFE49A'], [1, '#FFB02A']])}
  {dnGrad(u + 'gu', [[0, '#BFEBD8'], [1, '#7FCFAE']])}
</defs>;
const DINER_ICONS = ['coin','star','gear','book','decor','hat','heart','guests','pot','crown','clock','lock','check','close'];
const DinerIcon = ({ name, size = 32, style }) => {
  const u = dnUid('ic');
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ display:'block', overflow:'visible', flex:'none', ...style }}>{DN_ICON_DEFS(u)}{(DN_ICON[name] || DN_ICON.coin)(u)}</svg>;
};

Object.assign(window, { DinerDish, DinerIcon, DINER_DISHES, DINER_ICONS, dnUid, dnGrad, dnRad, dnLeaf, dnSteam, DN_SH });
