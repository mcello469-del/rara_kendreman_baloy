import { useId } from 'react'

type Span = { x: number; w: number }
type Layout = { gapZones: Span[]; platforms: (Span & { y: number })[] }
const range = (count: number) => Array.from({ length: count }, (_, i) => i)
const width = 2400

function Palm({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}><path d="M-4 0C-4-26 5-55 14-77l5 2C10-43 9-17 10 0Z"/><path d="M15-74Q-10-92-36-71q24-6 40 2-26-3-37 18 24-14 41-10-15 6-21 23 21-11 30-33 13 1 32 17-4-18-28-23 20-7 39 3-9-21-36-11 2-13 19-22-24 3-28 24-14-19-37-14 22 7 37 23Z"/></g>
}

function Joglo({ x, y, s }: { x: number; y: number; s: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-71 3H71l-11 7H-60Z" fill="#4b5234"/>
    <path d="M-54-40H54V0H-54Z" fill="#b97d4e" stroke="#684b39" strokeWidth="3"/>
    <path d="M-51-32h102v28H-51Z" fill="#d6a66d"/><path d="M-48-28h24v17h-24zm72 0h24v17H24Z" fill="#674a38"/>
    <path d="M-45-24h18m-12-4v16m66-12h18m-9-4v16" stroke="#dfb87b" strokeWidth="2"/>
    <path d="M-14-32h28V0h-28Z" fill="#4f3d32"/><path d="M-55-37v39m110-39v39" stroke="#634834" strokeWidth="5"/>
    <path d="M-79-37-57-55-40-58-19-79h38l21 21 17 3 22 18-14 8H-65Z" fill="#624134" stroke="#4c3c30" strokeWidth="3"/>
    <path d="M-76-37h152m-133-17h114m-80-9h46m-38-11h30M-47-53l-14 16m30-16-9 16m24-16-3 16m35-16 3 16m12-16 9 16m7-16 14 16" fill="none" stroke="#b07851" strokeWidth="2"/>
    <path d="M-72-31H72" stroke="#eead66" strokeWidth="3"/>
  </g>
}

function Bamboo({ x, s }: { x: number; s: number }) {
  return <g transform={`translate(${x} 328) scale(${s})`} fill="none" stroke="#354632" strokeLinecap="round">
    <path d="M0 0 8-92m8 92-2-116m14 116-3-84" strokeWidth="4"/>
    <path d="m7-81-17-8m16 23 20-14m-12-26 23-12m-23 28-17-14m29 32 23-13M1-25l-19-15m46 8 16-11" strokeWidth="2"/>
    <path d="M-17-91q18-5 22 9-16 0-22-9Zm50-25q17-13 28-10-12 15-28 10Zm8 37q10-13 25-11-7 13-25 11ZM-25-42q15-3 25 15-18-3-25-15Z" fill="#657951" stroke="none"/>
  </g>
}

export function LevelScenery({ tunnel, camera }: { tunnel: boolean; camera: number }) {
  const id = useId()
  return <g aria-hidden="true">
    <defs>
      <linearGradient id={`${id}air`} x2="0%" y2="100%"><stop stopColor={tunnel ? '#151529' : '#738273'}/><stop offset=".52" stopColor={tunnel ? '#34314c' : '#df9b71'}/><stop offset="1" stopColor={tunnel ? '#3e6172' : '#f6cd89'}/></linearGradient>
      <radialGradient id={`${id}sun`}><stop stopColor="#ffde98" stopOpacity=".8"/><stop offset="1" stopColor="#ffbd75" stopOpacity="0"/></radialGradient>
      <radialGradient id={`${id}lantern`}><stop stopColor="#ffbc6e" stopOpacity=".38"/><stop offset="1" stopColor="#ffa965" stopOpacity="0"/></radialGradient>
      <radialGradient id={`${id}crystal`}><stop stopColor="#7cefe5" stopOpacity=".45"/><stop offset="1" stopColor="#75d6e9" stopOpacity="0"/></radialGradient>
      <linearGradient id={`${id}field`} x2="0%" y2="100%"><stop stopColor="#a0a360"/><stop offset="1" stopColor="#415941"/></linearGradient>
      <pattern id={`${id}grain`} width="9" height="11" patternUnits="userSpaceOnUse"><path d="M1 2h1v1H1zm5 5h1v1H6z" fill="#ffefd3" opacity=".15"/></pattern>
    </defs>
    <rect width={width} height="385" fill={`url(#${id}air)`}/>
    {!tunnel ? <>
      <g transform={`translate(${camera * .7} 0)`}>
        <circle cx="461" cy="132" r="138" fill={`url(#${id}sun)`}/><circle cx="461" cy="132" r="55" fill="#ffe2a0"/>
        {range(8).map(i => <g key={i} transform={`translate(${i * 280 - 60} ${i % 3 * 26})`} fill="#ffe4bb" opacity=".48"><path d="M0 84h37l13-8h72l16 8h40v3H0ZM43 97h95v3H43Z"/></g>)}
        {range(8).map(i => <path key={i} transform={`translate(${i * 342 - 150} ${i % 3 * 13})`} d="M0 282 67 227l28-6 75-71 26-13 37-44 30 18 22 39 27 18 35 43 74 46 28 27Z" fill={i%2 ? '#7f806e' : '#898373'}/>)}
        {range(5).map(i => <path key={i} transform={`translate(${i * 560 - 80} 0)`} d="M0 306Q117 210 214 227T449 181l63 20 84 86v28Z" fill="#687a63"/>)}
      </g>
      <g transform={`translate(${camera * .36} 0)`}>
        <path d="M0 283Q115 239 242 261t249-7q117-42 240 9t252-7q115-41 242 9t247-12q113-37 246 9t243-8q113-32 235 8t204-9v83H0Z" fill={`url(#${id}field)`}/>
        {range(7).map(i => <g key={i} transform={`translate(${i*390-105} ${i%2*13})`}>
          <path d="M0 291q110-46 198-28t213-6M5 307q115-45 194-28t216-4M9 320q108-43 194-24t209-2" fill="none" stroke="#364f3d" strokeWidth="7"/>
          <path d="M0 287q110-46 198-28t213-6M5 303q115-45 194-28t216-4M9 316q108-43 194-24t209-2" fill="none" stroke="#d6bb76" strokeWidth="2" opacity=".75"/>
        </g>)}
      </g>
      {[113, 205, 758, 1048, 1500, 1755, 2080].map((x,i) => <Joglo key={x} x={x} y={330 - 10 * [1.09,.53,.82,.66,1,.7,.87][i]} s={[1.09,.53,.82,.66,1,.7,.87][i]}/>)}
      {[20, 378, 470, 834, 1137, 1420, 1640, 1788, 2090, 2215, 2390].map((x,i) => <Palm key={x} x={x} y={307+i%3*7} s={.63+i%4*.2} color={i%2 ? '#4a6248' : '#576e4d'}/>)}
      {[10, 483, 738, 1171, 1600, 1787, 2060, 2350].map((x,i) => <Bamboo key={x} x={x} s={.48 + i%3*.17}/>)}
      {[255, 410, 851, 1100, 1495, 1690, 2204].map(x => <g key={x} transform={`translate(${x} 325)`}><path d="M-35 0v-24m35 24v-23m35 23v-24m-76 9h82m-82 8h82" fill="none" stroke="#7b6140" strokeWidth="3"/><path d="M-41-16h82" stroke="#c6a46b" strokeWidth="1.5"/></g>)}
      <path d="M32 125q6-7 12 0 6-7 12 0m18-10q5-6 10 0 5-6 10 0m489 39q6-7 12 0 6-7 12 0" fill="none" stroke="#5b5d4f" strokeWidth="2"/>
    </> : <>
      <g transform={`translate(${camera * .48} 0)`}>
        {range(9).map(i => <g key={i} transform={`translate(${i*307-120} ${i%3*12})`}>
          <path d="M0 36 80 58 110 138 143 218 122 327H6l35-79 7-92Z" fill="#282b43"/>
          <path d="m152 47 63 1-21 74 20 61-17 55 35 91h-79l26-96-12-81Z" fill="#414058"/>
          <path d="M112 274v-65l-12-31 24-72 13 70 24 47v63Z" fill="#545168" opacity=".48"/>
        </g>)}
        <path d="M0 271q130-40 259 0t259 0 259 0 259 0 259 0 259 0 259 0 259 0 328 0v78H0Z" fill="#719aa2" opacity=".24"/>
      </g>
      <path d="M0 0h2400v42l-64-11-53 31-83-27-67 14-99 24-68-40-64 28-100-10-75 24-86-48-65 42-96-9-54-20-69 26-93-9-75 25-60-33-110 19-85-22-46 39-68-15-52-28-101 45-64-23-53-24-61 39-60-17-40 16-68-45-54 28-62-18-49 27-38-25-68 14-43-22-61 30-69-16-74 17Z" fill="#202037" stroke="#4b4260" strokeWidth="4"/>
      {range(25).map(i => <g key={i} transform={`translate(${i*100+9} ${27+i%4*7})`}><path d={`M-26 0h52L2 ${36+i%5*10}l-12-30Z`} fill={i%3 ? '#38344f' : '#483e59'}/><path d={`m-8 4 10 ${27+i%5*10} 4-26`} fill="#64536d" opacity=".6"/></g>)}
      {[107, 427, 846, 1140, 1515, 1820, 2240].map((x,i) => <g key={x} transform={`translate(${x} ${142+i%2*19})`}>
        <circle r="91" fill={`url(#${id}lantern)`}/><path d="M0-110V-16m-14 0h28m-12 0-8 10m10-10 8 10" stroke="#745744" strokeWidth="3"/>
        <path d="m-12-6 4-5H8l4 5-2 19H-10Z" fill="#f9c077" stroke="#4f3b39" strokeWidth="3"/><path d="M-6 9 0-6 6 9Z" fill="#fff0af"/><path d="M-13 14h26m-11-24V13" stroke="#775037" strokeWidth="2"/>
      </g>)}
      {[45,355,510,792,1004,1220,1492,1870,2203,2370].map((x,i)=><g key={x} transform={`translate(${x} 328) scale(${.65+i%4*.15})`}>
        <circle cy="-30" r="57" fill={`url(#${id}crystal)`}/><path d="M-31 0l-12-13 2-25 23 11 7 21L-8-47 3-62l14 14 6 33 7-16 20-8-2 24L34 0Z" fill="#3f8d99" stroke="#2f4659" strokeWidth="3"/>
        <path d="m3-62 4 48L-8-47ZM-41-38l17 26 6-15Zm91-1L33-11l-3-20Z" fill="#8acec7"/><path d="m7-14 10-34 6 33L11 0Z" fill="#5aafad"/>
      </g>)}
    </>}
    <rect width={width} height="385" fill={`url(#${id}grain)`}/>
  </g>
}

export function LevelTerrain({ tunnel, layout }: { tunnel: boolean; layout: Layout }) {
  const id = useId()
  const ground = [0, ...layout.gapZones.map(({ x, w }) => x+w)].map((x,i)=>({x,w:(layout.gapZones[i]?.x ?? width)-x}))
  const top = tunnel ? '#86a5a8' : '#aaba70'
  return <g aria-hidden="true">
    <defs>
      <linearGradient id={`${id}water`} x2="0%" y2="100%"><stop stopColor={tunnel ? '#29334d' : '#63c4b4'}/><stop offset="1" stopColor={tunnel ? '#101224' : '#225c67'}/></linearGradient>
      <pattern id={`${id}layer`} width="81" height="43" patternUnits="userSpaceOnUse"><rect width="81" height="43" fill={tunnel?'#34354e':'#634a3a'}/><path d="M0 8 16 4l13 4 29-4 23 5M0 27l10 2 19-6 23 3 29-3M21 8l5 14m38 4 4 17" fill="none" stroke={tunnel?'#575471':'#8d6246'} strokeWidth="3"/><path d="m39 14 15-2 6 3m-47 20 20-4 9 3" fill="none" stroke={tunnel?'#6b647f':'#b58255'} strokeWidth="2"/></pattern>
    </defs>
    {layout.gapZones.map(({x,w}) => <g key={x} transform={`translate(${x} 330)`}>
      <rect width={w} height="55" fill={`url(#${id}water)`}/>
      {tunnel ? <>
        <path d={`M0 0l12 8 4 16 13 12 5 19H0ZM${w} 0l-15 6-5 20-12 16-6 13h38Z`} fill="#514761"/>
        <path d={`M5 8l11 14 3 14m${w-32}-26-6 19-8 9`} fill="none" stroke="#88728f" strokeWidth="2"/>
        <path d={`M24 45q${w/4} -10 ${w/2} -2t${w/4} -3v15H24Z`} fill="#57486b" opacity=".8"/>
      </> : <>
        <path d={`M0 0h${w}v5H0Z`} fill="#b9ede0"/>
        {range(9).map(i => <path key={i} d={`M${8+(i*31)%(w-57)} ${12+i*4}q10-3 19 0t19 0`} fill="none" stroke={i%3?'#a0e0d4':'#e0f5df'} strokeWidth={i%3?1.5:2.5} opacity={.85-i*.043}/>)}
        <path d={`M0 0l8 7-2 12 12 17 4 19H0Zm${w} 0-10 8 4 14-15 16-2 17h23Z`} fill="#456d62" opacity=".85"/>
        {[5,w-13].map(px => <path key={px} d={`M${px} 8v-17m1 10 8-14m-8 13-6-8`} fill="none" stroke="#809b55" strokeWidth="2"/>)}
      </>}
    </g>)}
    {ground.map(({x,w}) => <g key={x} transform={`translate(${x} 330)`}>
      <path d={`M0 0h${w}v13l-5 6 5 10v26H0V29l5-8L0 14Z`} fill={`url(#${id}layer)`}/>
      <path d={`M0 1h${w}`} stroke={top} strokeWidth="2"/>
      <path d={`M0 5h${w}`} stroke={tunnel?'#626981':'#63794b'} strokeWidth="5"/>
      {range(Math.floor(w/20)).map(i=><path key={i} d={`M${i*20+3} 7h${7+i%3*3}l-3 ${4+i%4}h-5Z`} fill={tunnel?'#71768b':'#89985a'}/>)}
      {!tunnel && range(Math.floor(w/53)).map(i=><path key={i} d={`M${i*53+14} 0v-8l4 5 5-8-1 11Z`} fill={i%2?'#a6ae61':'#8d9e51'}/>)}
    </g>)}
    {layout.platforms.map(({x,y,w}) => <g key={x} transform={`translate(${x} ${y})`}>
      <path d={`M0 1h${w}l-4 12-10 ${tunnel?12:7}H17L5 13Z`} fill={tunnel?'#4c4d68':'#665c49'} stroke={tunnel?'#262a40':'#493f37'} strokeWidth="2"/>
      <path d={`M3 3h${w-6}l-3 6H7Z`} fill={top}/>
      <path d={`M7 10h${w-14}l-9 9H19Z`} fill={tunnel?'#666881':'#857257'}/>
      {range(Math.floor(w/18)).map(i=><path key={i} d={`M${9+i*17} ${i%2?9:12}l5 3h6`} fill="none" stroke={tunnel?'#9990aa':'#a69068'} strokeWidth="1.5"/>)}
      {!tunnel && <path d={`M8 4v-7l3 4 4-6 2 9m${w-33} 0 3-7 4 5 5-4v6`} fill="#8b9e58"/>}
    </g>)}
  </g>
}

export function LevelGate({ x, tunnel, open, keys }: { x: number; tunnel: boolean; open: boolean; keys: number }) {
  const id=useId()
  const aperture="M28 330v-59l15-22 15-10 15 10 15 22v59Z"
  const metal=tunnel?'#91c6be':'#e1b27b'
  return <g transform={`translate(${x} 0)`}>
    <defs>
      <linearGradient id={`${id}portal`} x2="0%" y2="100%"><stop stopColor={tunnel?'#daf9e7':'#fff4c5'}/><stop offset="1" stopColor={tunnel?'#3f9b98':'#e5a252'}/></linearGradient>
      <clipPath id={`${id}door`}><path d={aperture}/></clipPath>
    </defs>
    {tunnel ? <>
      <path d="M-17 330V265L7 220l25-12 26-26 26 26 25 12 24 45v65Z" fill="#4e506b" stroke="#262539" strokeWidth="5"/>
      <path d="M-9 328v-59l26-45 24-10 17-19 17 19 24 10 26 45v59" fill="none" stroke="#85839b" strokeWidth="5"/>
      <path d="M0 259l17 8m-26 21h30m-30 22h30m95-51-17 8m26 21H95m30 22H95M24 222l10 13m58-13-10 13" stroke="#303448" strokeWidth="3"/>
      <path d="M46 215l12-12 12 12-12 12Z" fill="#a0d6ca" stroke="#313e52" strokeWidth="2"/>
      {[3,113].map(cx=><path key={cx} d={`M${cx-8} 322l8-23 8 23-8 6Z`} fill="#71bbb6" stroke="#314655" strokeWidth="2"/>)}
    </> : <>
      <path d="M2 330V239h112v91" fill="#985839" stroke="#4d352c" strokeWidth="5"/>
      <path d="M-18 237l16-11 23-5 21-24h32l21 24 23 5 16 11-14 11H-4Z" fill="#703d32" stroke="#4d352c" strokeWidth="4"/>
      <path d="M-12 236h140m-115-10h90m-73-10h56m-45-10h34M19 224l-10 12m27-12-6 12m50-12 6 12m11-12 10 12" stroke="#cd8e59" strokeWidth="2"/>
      <path d="M7 329v-81h15v81m72 0v-81h15v81" fill="#b47949" stroke="#5e3d2e" strokeWidth="3"/>
      <path d="m9 260 5-5 5 5-5 5zm88 0 5-5 5 5-5 5zM9 313l5-5 5 5-5 5zm88 0 5-5 5 5-5 5z" fill="#f2cc88"/>
    </>}
    <path d={aperture} fill={open?`url(#${id}portal)`:'#22252b'} stroke={metal} strokeWidth="4"/>
    <g clipPath={`url(#${id}door)`}>
      {[-1,1].map(side=><g key={side} style={{ transform:`translateX(${open ? side*31 : 0}px)` }} className="motion-safe:transition-transform motion-safe:duration-700">
        <path d={`M58 239  ${58+side*30} 263v67H58Z`} fill={tunnel?'#555971':'#71412d'} stroke={metal} strokeWidth="2"/>
        <path d={`M${58+side*17} 274l${side*8} 10 ${-side*8} 10 ${-side*8} -10Z`} fill="none" stroke={metal} strokeWidth="2"/>
      </g>)}
      {open && <path d="M58 271l2 12 12 2-12 2-2 12-2-12-12-2 12-2Z" fill="#fff5cf"/>}
    </g>
    <path d="M17 330h82" stroke={metal} strokeWidth="3"/>
    <rect x="10" y="157" width="96" height="29" rx="6" fill="#22252b" stroke={metal} strokeWidth="1.5"/>
    <text x="58" y="176" textAnchor="middle" fill="#fff2cf" fontSize="14" fontWeight="800">{open?'OPEN':`KEYS ${keys}/4`}</text>
  </g>
}
