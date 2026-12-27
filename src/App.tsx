import type React from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { LevelGate, LevelScenery, LevelTerrain } from './LevelArt'
import bouquet from './bouquet.txt?raw'

const poses = [
  { name: 'Idle', en: 'IDLE', tone: 'bg-[#f5e8d4]', detail: 'Rara’s main silhouette, with her flowing shawl.' },
  { name: 'Running', en: 'RUN', tone: 'bg-[#e7ecd9]', detail: 'Rara’s shawl follows her movement as she runs.' },
  { name: 'Jumping', en: 'JUMP', tone: 'bg-[#f7e5bd]', detail: 'A jumping pose with raised arms and bent knees.' },
  { name: 'Back View', en: 'BACK', tone: 'bg-[#eee4e8]', detail: 'Her hair bun, jasmine flowers, and batik pattern are visible from behind.' },
] as const

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, string> = {
    spark: 'M12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5Z',
    play: 'M8 5v14l12-7z', arrow: 'M5 12h14m-6-6 6 6-6 6', grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    game: 'M6 7h12c2 0 3 2 4 6l1 3c.5 3-2 4-4 2l-3-3H8l-3 3c-2 2-4.5 1-4-2l1-3c1-4 2-6 4-6Zm1 2v5m-2.5-2.5h5m6.5 0h.1m3 0h.1',
    close: 'm6 6 12 12M6 18 18 6', left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', up: 'm5 15 7-7 7 7',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name === 'play' || name === 'spark' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Bloom({ x, y, s = 1, white = false }: { x: number; y: number; s?: number; white?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-2-7h4v3h4v4H4v4H1v3h-4V4h-3V0h-2v-4h6Z" fill={white ? '#fff2c9' : '#ffcb58'} stroke={white ? '#b47b3c' : '#a76b2a'} strokeWidth="1" /><path d="M-2-2h4v4h-4Z" fill={white ? '#d89f45' : '#fff0a0'} /></g>
}

function Rara({ pose = 0 }: { pose?: number }) {
  const uid = useId()
  const back = pose === 3, run = pose === 1, jump = pose === 2
  return <svg viewBox="0 0 132 169" className="h-full w-full overflow-visible" aria-hidden="true">
    <defs><pattern id={uid} width="13" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-33)"><path fill="#532b26" d="M0 0h13v14H0z"/><path stroke="#a75532" strokeWidth="4" d="M0 2h13"/><path fill="#d99648" d="M5 6h3v2h2v2H8v2H5v-2H3V8h2z"/></pattern></defs>
    <g transform={run ? 'translate(12 -1) rotate(7 65 125)' : jump ? 'translate(0 -8) rotate(-5 65 125)' : undefined} stroke="#35231f" strokeWidth="2.4" strokeLinejoin="round">
      <path fill="#be792e" d={run ? 'M48 101 19 102 4 117 10 129 37 117 62 119Z' : jump ? 'M49 100 24 105 10 126 17 136 40 121 63 116Z' : 'M45 98 28 118 20 151 34 155 59 120Z'}/>
      <path fill="#f7bc50" d={run ? 'M49 97 22 98 4 114 8 122 32 109 57 114Z' : jump ? 'M49 96 22 104 10 123 15 128 40 115 58 112Z' : 'M47 98 30 114 23 147 32 150 52 119Z'}/>
      <path fill="#e9a643" d={run ? 'm77 100 16 6 5 20-9 3-16-20Z' : jump ? 'm75 99 22 6 13 18-8 9-19-16-14-6Z' : 'm78 99 13 15 14 36-12 5-21-34Z'}/>
      <path fill="#372422" d={run ? 'M54 137 45 150 35 151 30 158 49 159 64 145 76 142 89 156 100 156 101 149 87 145 79 133Z' : jump ? 'M53 131 48 147 35 148 35 155 55 155 65 142 75 142 80 153 96 153 97 147 88 145 81 132Z' : 'M49 143h13v13l-7 6H40v-6l9-4Zm19 0h13v9l10 4v6H76l-8-6Z'}/>
      <path fill={`url(#${uid})`} d={run ? 'M52 106h27l9 25 1 8-13 6-12-9-12 12-17-8 10-15Z' : jump ? 'M52 106h27l13 24 3 11-17 6-15-7-13 5-13-8 7-16Z' : 'M51 106h28l7 18 7 27-16 4-13-1-13 1-15-5 8-27Z'}/>
      <path fill="#362722" d="M46 86h39l3 10-8 14H50l-7-14Z"/>
      <path fill="#ffcc65" stroke="#98572c" strokeWidth="1.4" d="M49 103h32l2 6-18 4-18-4Z"/>
      {!back && <><path fill="none" stroke="#ecaa42" strokeWidth="1.5" d="m50 89 15 8 15-8m-15 7v11"/><Bloom x={65} y={108} s={.75}/></>}
      <path fill="#f3b788" d={jump ? 'm47 88-8 2-8-10-1-8-8 2v10l12 16 12-3Zm36 0 9 1 8-10 1-8 8 2v10L98 99l-14-3Z' : run ? 'm47 88-9 4-7 12 5 5 14-10Zm35 1 10 7 11-6 5 7-13 11-14-8Z' : 'm47 88-10 4-3 12-6 11 5 6 9-5 6-16Zm36 0 10 4 3 12 6 11-5 6-9-5-6-16Z'}/>
      <path stroke="#f2b64b" strokeWidth="3.6" d={jump ? 'm24 79 7-1m68 1 8 1' : run ? 'm34 100 6 5m58-11 4 6' : 'm31 110 8 4m52 0 8-4'}/>
      <path fill="#f1b088" d="M58 71h14v11l12 6-8 6-11 3-12-3-8-6 13-6Z"/>
      <path fill="#322421" d="M32 32h6V22h10v-7h34v6h10v10h7v33l-9 15H42L30 65Z"/>
      <path fill="#4b3328" stroke="none" d="M39 27h12v-6h27v5h12v11H39Zm-3 20h7v23h-7Zm51-9h8v28h-8Z"/>
      <path fill="#f2b487" d="M37 54h-6l-3 6 3 10 7 1 6 9 10 6h20l13-7 6-10 6-1 3-10-4-5h-6V42H37Z"/>
      <path fill="#ffd0a2" stroke="none" d="M42 49h45v18l-7 12-9 3H56l-10-6-5-12Z"/>
      {back ? <path fill="#362723" d="M34 42 48 29h32l15 13v19l-10 16-13 7H57l-14-7-9-13Z"/> : <>
        <path fill="#372720" d="M34 53V39l9-11 15-6h17l14 7 8 10v16l-9-3-12-9-12-9-9 10-13 9-6 7Z"/>
        <path fill="none" stroke="#634434" strokeWidth="1.3" d="M38 48q13-4 22-16m9 1q9 11 24 16"/>
        <path fill="#432522" stroke="none" d="M43 58h5v-2h8v3h3v7l-3 4h-8l-3-4v-5h-2Zm27 1h3v-3h9v2h5v3h-3v5l-3 4h-8l-3-4Z"/>
        <path fill="#fff4d7" stroke="none" d="M49 58h4v4h-4zm25 0h4v4h-4z"/>
        <path fill="none" stroke="#934936" strokeWidth="1.45" d="m60 74 3 2h4l3-2"/>
        <path fill="#e88c77" stroke="none" d="M44 69h7v3h-7zm35 0h7v3h-7z"/>
      </>}
      <path fill="#efae42" stroke="#7c4d28" strokeWidth="1.6" d="M33 42v-7l8-7 9-3 3-8 5-3 2-7 5-5 5 5 3 7 5 3 3 8 9 3 8 7v7l-9-6-13-5H54l-12 5Z"/>
      <path fill="#ffe183" stroke="none" d="m65 7 4 12 6 4-10 10-10-10 6-4Zm-18 22 7-3v4l-9 4Zm29-3 7 3 2 5-9-4Z"/>
      <Bloom x={65} y={25} s={.88}/>
      {[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2]].map(([side,i]) => <Bloom key={`${side}-${i}`} x={65 + side * (32 + (i === 1 ? 3 : 0))} y={44 + i * 7} s={.72} white/>)}
      <path fill="#f9c45b" stroke="#8c532b" strokeWidth="1.3" d="m34 66 4 5-3 6-4-5Zm61 0 4 6-4 5-4-6Z"/>
    </g>
  </svg>
}


const WORLD_WIDTH = 2400
const VIEW_WIDTH = 740
const groundY = 330

// Each stage has a distinct route: rocky village rivers and cave ledges and gaps.
const stageLayouts = [
  {
    npcPositions: [300, 900, 1500, 2130],
    checkpointPositions: [70, 760, 1450, 2050],
    gapZones: [{ x: 520, w: 190 }, { x: 1190, w: 205 }, { x: 1830, w: 190 }],
    platforms: [
      { x: 535, y: 292, w: 48 }, { x: 598, y: 270, w: 48 }, { x: 660, y: 292, w: 48 },
      { x: 1210, y: 286, w: 54 }, { x: 1278, y: 258, w: 54 }, { x: 1345, y: 286, w: 48 },
      { x: 1848, y: 292, w: 50 }, { x: 1910, y: 268, w: 50 }, { x: 1972, y: 292, w: 48 },
      { x: 970, y: 278, w: 95 }, { x: 1570, y: 278, w: 100 },
    ],
  },
  {
    npcPositions: [260, 900, 1575, 2160],
    checkpointPositions: [70, 850, 1530, 2150],
    gapZones: [{ x: 640, w: 145 }, { x: 1300, w: 165 }, { x: 1940, w: 145 }],
    platforms: [
      { x: 650, y: 274, w: 76 }, { x: 716, y: 226, w: 68 },
      { x: 1000, y: 250, w: 105 }, { x: 1135, y: 205, w: 90 },
      { x: 1315, y: 278, w: 72 }, { x: 1380, y: 235, w: 72 },
      { x: 1600, y: 255, w: 110 }, { x: 1740, y: 210, w: 90 },
      { x: 1955, y: 275, w: 70 }, { x: 2018, y: 230, w: 68 },
    ],
  },
]

type NpcInfo = { name: string; role: string; shirt: string; skin: string; hair: string; accessory: 'headcloth' | 'hairbun' | 'cap' | 'turban' }
const villageNpcs: NpcInfo[] = [
  { name: 'GEMBUL', role: 'Messenger', shirt: '#a64e35', skin: '#c98259', hair: '#34251f', accessory: 'headcloth' },
  { name: 'VILLAGER', role: 'Resident', shirt: '#3f7258', skin: '#bd7955', hair: '#30231d', accessory: 'cap' },
  { name: 'KI AGENG MANGGE', role: 'Elder', shirt: '#72503a', skin: '#c78b66', hair: '#33251f', accessory: 'hairbun' },
  { name: 'VILLAGER', role: 'Witness', shirt: '#a77a35', skin: '#c98259', hair: '#382820', accessory: 'turban' },
]
const tunnelNpcs: NpcInfo[] = [
  { name: 'MINER', role: 'Tunnel Keeper', shirt: '#6b5542', skin: '#c98259', hair: '#30231d', accessory: 'cap' },
  { name: 'KI AGENG MANGLI', role: 'Legendary Figure', shirt: '#793e36', skin: '#c98259', hair: '#30231d', accessory: 'headcloth' },
  { name: 'VILLAGER', role: 'Helper', shirt: '#456b58', skin: '#bd7955', hair: '#30231d', accessory: 'turban' },
  { name: 'GUARD', role: 'Gatekeeper', shirt: '#8a6838', skin: '#c98259', hair: '#30231d', accessory: 'hairbun' },
]

function NpcSprite({ npc, number, active, complete, tunnel, x }: { npc: NpcInfo; number: number; active: boolean; complete: boolean; tunnel: boolean; x: number }) {
  const elder = npc.role === 'Elder' || npc.role === 'Legendary Figure'
  const miner = npc.name === 'PENAMBANG'
  const courier = npc.name === 'GEMBUL'
  const accent = tunnel ? '#aaddd1' : '#f4ce88'
  const labelWidth = Math.max(130, npc.name.length * 8.5 + 42)
  return <g transform={`translate(${x} 0)`} strokeLinejoin="round">
    <ellipse cy="329" rx="27" ry="4" fill="#141b20" opacity=".54"/>
    {active && <ellipse cy="288" rx="37" ry="44" fill={accent} opacity=".23"/>}
    <g stroke="#30262a" strokeWidth="2.6">
      <path d="M-15 311h30l5 11-5 4-8-2-7 3-8-3-8 2-5-4Z" fill="#694338"/>
      <path d="M-16 319l-5 8v3h16l3-6m18-5 5 8v3H5l-3-6" fill="#382d2c"/>
      <path d={elder?'M-15 285h30l11 10-5 15-6 6h-30l-6-6-5-15Z':'M-14 285h28l9 8-6 10-3 13h-28l-3-13-6-10Z'} fill={npc.shirt}/>
      <path d="m-16 298 10-9 6 11 6-11 9 9m-29 13h28m-14-10v10" fill="none" stroke={accent} strokeWidth="1.6"/>
      <path d="m-21 295-9 11 3 6 6 1 8-13m34-5 9 11-3 6-6 1-8-13" fill={npc.skin}/>
      <path d="M-17 268l5-9h24l7 10v11l-8 10H-9l-9-9Z" fill={npc.skin}/>
      <path d="M-14 267v10l4 7 6 3h13l7-8v-11l-8 2-7-5-8 6Z" fill="#efb48a" stroke="none"/>
      <path d="m-16 276-4-4-4 3 2 8 6 1m32-8 4-4 4 3-2 8-6 1" fill={npc.skin} strokeWidth="2"/>
      <path d="M-11 276h5v4h-5Zm16 0h5v4H5Z" fill="#392829" stroke="none"/>
      <path d="m-3 284 3 1 3-1" fill="none" stroke="#874b3a" strokeWidth="1.4"/>
      {elder && <path d="m-12 280 9 4 3-2 3 2 9-4-4 9-8 5-8-5Z" fill={npc.role==='Elder'?'#d6c8b3':'#68413a'} strokeWidth="1.8"/>}
      {npc.accessory === 'headcloth' && <><path d="m-20 272 5-14 12-8 17 3 8 13-9 7-10-5-11 4Z" fill={courier?'#d99b52':'#943f44'}/><path d="m-14 267 11-12 10 4 9 7-9-2-4 3-6-4Z" fill={accent} stroke="none"/></>}
      {npc.accessory === 'cap' && (miner ? <><path d="m-22 272 4-14 12-7h13l12 9 4 12Z" fill="#854a33"/><path d="M-10 258h20v10h-20Z" fill="#f8d18e"/><path d="M-4 259h8v7h-8Z" fill="#fff4be" stroke="none"/></> : <><path d="m-27 271 17-11L0 248l12 15 17 8-12 3h-37Z" fill="#c7a25f"/><path d="m-17 269 17-17 13 16m-30 0h31" stroke="#f6d496" fill="none" strokeWidth="1.4"/></>)}
      {npc.accessory === 'hairbun' && <><path d="m-19 271 4-14 8-2v-7l7-4 7 4v7l10 4 3 12-13-2-7-4-8 5Z" fill={npc.hair}/><path d="m-18 268 12-4 6 2 7-3 12 5" stroke={accent} fill="none" strokeWidth="2"/></>}
      {npc.accessory === 'turban' && <><path d="m-21 272 3-14 10-7 10 5 10-5 9 9 2 11-10 1L0 267l-11 5Z" fill={tunnel?'#9ebcb1':'#ead2a4'}/><path d="m-15 264 13-4 14 7m-17-3 10 1" stroke="#8f785f" fill="none" strokeWidth="1.5"/></>}
      {courier && <path d="m12 291 15 5-3 13-16-5Z" fill="#edcc97"/>}
      {miner && <path d="M23 305h11v14H23Z" fill="#ffd889"/>}
      {npc.role === 'Elder' && <path d="M-30 293v35m-4-34 4-4 5 4" fill="none" stroke="#b98b66" strokeWidth="3"/>}
    </g>
    <rect x={-labelWidth/2} y="209" width={labelWidth} height="33" rx="6" fill={tunnel?'#27283e':'#352a24'} stroke={accent} strokeWidth="1"/>
    <circle cx={-labelWidth/2+14} cy="225.5" r="9.5" fill={complete?'#b5d292':accent}/>
    <text x={-labelWidth/2+14} y="230" textAnchor="middle" fontSize="13" fontWeight="900" fill="#292529">{complete?'✓':number}</text>
    <text x="10" y="224" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff0d4">{npc.name}</text>
    <text x="10" y="237" textAnchor="middle" fontSize="12" fill={accent}>{npc.role}</text>
    {active && <g><rect x="-36" y="180" width="72" height="22" rx="5" fill={accent}/><text x="0" y="196" textAnchor="middle" fontSize="13" fontWeight="900" fill="#28242a">Press E</text></g>}
  </g>
}

function VillageHouse({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} shapeRendering="crispEdges">
    <path d="M-62 0 0-48 62 0v48h-124Z" fill="#b87945" stroke="#523729" strokeWidth="4" />
    <path d="M-72 1 0-58 72 1 60 8 0-41-60 8Z" fill="#5b3929" stroke="#39271f" strokeWidth="5" />
    <path d="M-55 9h110v39H-55Z" fill="#d69a5d" stroke="#67452e" strokeWidth="3" />
    <path d="M-15 48V17q15-22 30 0v31Z" fill="#4b3025" stroke="#39271f" strokeWidth="3" />
    <path d="M-44 15h22v17h-22zm66 0h22v17H22Z" fill="#f1d49b" stroke="#67452e" strokeWidth="3" />
    <path d="M-63 49h126" stroke="#4c633c" strokeWidth="7" />
    <path d="M-72 53h144" stroke="#3c4e32" strokeWidth="4" />
  </g>
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} shapeRendering="crispEdges">
    <path d="M-7 0h14v-58h-14Z" fill="#65442e" stroke="#3c3022" strokeWidth="3" />
    <path d="M-42-48q-12-22 8-39 1-26 29-24 28-2 31 24 22 14 10 39-10 20-39 17-30 5-39-17Z" fill="#47754b" stroke="#2d5037" strokeWidth="4" />
    <path d="M-25-65q5-19 24-21 19 1 25 20" fill="none" stroke="#82a45d" strokeWidth="7" />
    <path d="M-5-92v20m-20 5 12 7m31-13-12 9" stroke="#a4b66b" strokeWidth="4" />
  </g>
}

type FallingRock = { x: number; y: number; phase: 'idle' | 'warning' | 'falling' | 'cooldown'; timer: number }
const createFallingRocks = (): FallingRock[] => [460, 1050, 1740].map(x => ({ x, y: -35, phase: 'idle', timer: 0 }))

type TunnelGuard = { x: number; min: number; max: number; dir: number }
const createTunnelGuards = (): TunnelGuard[] => [
  { x: 560, min: 500, max: 610, dir: 1 },
  { x: 1190, min: 1160, max: 1270, dir: -1 },
  { x: 1830, min: 1770, max: 1890, dir: 1 },
]

function Forest({ player, collected = [], playing = false, cameraX = 0, keysWon = 0, stageIndex = 0, rocks = [], guards = [], gateOpen = false }: { player: { x: number; y: number; pose: number; dir: number }; collected?: number[]; playing?: boolean; cameraX?: number; keysWon?: number; stageIndex?: number; rocks?: FallingRock[]; guards?: TunnelGuard[]; gateOpen?: boolean }) {
  const tunnel = stageIndex === 1
  const npcs = tunnel ? tunnelNpcs : villageNpcs
  const layout = stageLayouts[stageIndex]
  return <svg viewBox={`${cameraX} 0 ${VIEW_WIDTH} 385`} className="block w-full" role="img" aria-label={tunnel ? 'Mount Mangge Tunnel' : 'Traditional Mangge Village'}>
    <LevelScenery tunnel={tunnel} camera={cameraX}/>
    <LevelTerrain tunnel={tunnel} layout={layout}/>
    {tunnel && rocks.map((rock,i)=>rock.phase!=='idle'&&rock.phase!=='cooldown'&&<g key={`falling-rock-${i}`} transform={`translate(${rock.x} ${rock.phase==='warning'?0:rock.y})`}>
      {rock.phase==='warning' ? <>
        <ellipse cx="0" cy="318" rx="25" ry="7" fill="#f4c66d" opacity=".75"/>
        <path d="M-9 296 0 282 9 296Z" fill="#f4c66d" stroke="#523b28" strokeWidth="2"/>
        <text x="0" y="273" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff0c7" stroke="#263237" strokeWidth="2" paintOrder="stroke">AWAS!</text>
      </> : <>
        <path d="M-23-17 -9-29 12-25 25-7 19 16 2 27-20 15-28-3Z" fill="#81796c" stroke="#282d2d" strokeWidth="4"/>
        <path d="M-12-14 0-21 11-13 5-2-8 1Z" fill="#a7a092" opacity=".8"/>
        <path d="M-18 8-5 14 8 10" fill="none" stroke="#5a554e" strokeWidth="4"/>
      </>}
    </g>)}
    {tunnel && guards.map((guard,i)=><g key={`tunnel-guard-${i}`} transform={`translate(${guard.x} 0) scale(${guard.dir} 1)`}>
      <ellipse cy="329" rx="28" ry="5" fill="#15182a" opacity=".6"/>
      <path d="M-24 315l4-19 9-7h22l10 8 4 18-7 13H-17Z" fill="#554b69" stroke="#292538" strokeWidth="4"/>
      <path d="m-23 295-5-13 13 5 8-11 7 6 8-6 8 11 13-5-5 13-8 9-5 12h-22l-5-12Z" fill="#786882" stroke="#292538" strokeWidth="3"/>
      <path d="m-16 297 9 1 2 4-9 1Zm32 0-9 1-2 4 9 1Z" fill="#ffc476"/>
      <path d="m0 284 4 7-4 5-4-5Z" fill="#b9a1b8"/><path d="m-7 308 7 3 7-3m-22 13 6-4m24 4-6-4" fill="none" stroke="#342f45" strokeWidth="2.5"/>
    </g>)}
    {layout.checkpointPositions.slice(1).map((x,i)=><g key={`checkpoint-${x}`} transform={`translate(${x} 0)`}><path d="M0 321v-62" stroke="#5b3b27" strokeWidth="5"/><path d="M3 260h33l-7 12H3Z" fill="#f0c66d" stroke="#694523" strokeWidth="2"/><circle cx="0" cy="258" r="5" fill="#fff0b8" stroke="#694523" strokeWidth="2"/><text x="18" y="269" textAnchor="middle" fontSize="7" fontWeight="900" fill="#49301e">CP {i+1}</text></g>)}
    {playing && <LevelGate x={WORLD_WIDTH-143} tunnel={tunnel} open={gateOpen} keys={keysWon}/>}
    {playing && npcs.map((npc,i)=><NpcSprite key={`${stageIndex}-${i}`} npc={npc} number={i+1} x={layout.npcPositions[i]} tunnel={tunnel} complete={collected.includes(i)} active={!collected.includes(i) && Math.abs(player.x-layout.npcPositions[i])<85}/>)}
    <ellipse cx={player.x} cy="331" rx={playing?17:40} ry={playing?4:7} fill="#17251c" opacity=".38"/>
    <g transform={`translate(${player.x} ${player.y}) scale(${player.dir} 1)`}><svg x={playing?-23:-77} y={playing?-56:-193} width={playing?46:154} height={playing?59:199} viewBox="0 0 132 169" overflow="visible"><Rara pose={player.pose}/></svg></g>
  </svg>
}

type QuizQuestion = { question: string; options: string[]; answer: number; explanation: string }
type GameStage = { id: number; title: string; description: string; questions: QuizQuestion[] }
const gameStages: GameStage[] = [
  { id:1, title:'The Village of Mangge', description:'Explore the village and meet its people.', questions:[
    {question:'Why do people forget their cooking when they see Rara Kandreman?',options:['Because she is very kind.','Because she is very beautiful.','Because she sings beautifully.','Because she tells funny stories.'],answer:1,explanation:'People are so amazed by Rara’s beauty that they forget about their cooking.'},
    {question:'Who does Ki Ageng Mangli send to deliver his proposal letter to Rara?',options:['Ki Ageng Mangge','A village farmer','Gembul','A village leader'],answer:2,explanation:'Ki Ageng Mangli sends Gembul to deliver his proposal letter to Rara.'},
    {question:'What condition does Ki Ageng Mangge give to Ki Ageng Mangli?',options:['He must build a house in one night.','He must plant a thousand trees.','He must build a bridge across the river.','He must dig a water tunnel through the mountain in one night.'],answer:3,explanation:'Ki Ageng Mangge challenges Ki Ageng Mangli to dig a water tunnel through the mountain in one night.'},
    {question:'Why does Ki Ageng Mangli eat three baskets of rice before digging?',options:['Because he is celebrating.','Because the Balasewu power makes him hungry.','Because Gembul asks him to eat.','Because he wants to cook for Rara.'],answer:1,explanation:'The power of Balasewu makes Ki Ageng Mangli very hungry, so he eats three baskets of rice.'},
  ]},
  { id:2, title:'The Mount Mangge Tunnel', description:'Explore the mountain tunnel and discover the ending of the legend.', questions:[
    {question:'How do the villagers trick Ki Ageng Mangli into thinking morning has come?',options:['They make sounds with mortars, chickens, and bonfires.','They light candles around his house.','They ring the village bells.','They ask Gembul to wake him up.'],answer:0,explanation:'The villagers pound rice with mortars, make chickens crow, and light bonfires to make him think morning has come.'},
    {question:'What happens to Ki Ageng Mangge during the fight?',options:['He runs away from the village.','He falls into the tunnel.','He collapses from exhaustion and snores loudly.','He wins and celebrates with the villagers.'],answer:2,explanation:'Ki Ageng Mangge collapses from exhaustion and snores loudly during the fight.'},
    {question:'What happens when Rara jumps into the kedung?',options:['She disappears into the water.','She stands in knee-deep mud because the water is low.','She swims to the other side.','She finds a hidden treasure.'],answer:1,explanation:'The water is low, so Rara lands in knee-deep mud.'},
    {question:'What is the main moral lesson of the new version story?',options:['Power can solve every problem.','People should always follow their parents.','Love cannot be forced, and everyone has the right to refuse.','Being rich is the most important thing.'],answer:2,explanation:'Love cannot be forced, and everyone has the right to refuse a marriage proposal.'},
  ]},
]
type World = { x:number; y:number; v:number; vx:number; dir:number; pose:number }
type SavedGame = {
  version: 1
  stageIndex: number
  keysWon: number[]
  checkpointX: number
  world: World
  moveSpeed: number
  finished: boolean
  correctAnswers?: number
  wrongAnswers?: number
  savedAt: number
}
const SAVE_KEY = 'rara-kandreman-save-v1'
const initial = ():World => ({x:70,y:330,v:0,vx:0,dir:1,pose:0})
function loadSavedGame(): SavedGame | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Partial<SavedGame>
    if (data.version !== 1 || ![0,1].includes(data.stageIndex ?? -1) || !Array.isArray(data.keysWon) || !data.world) return null
    const w = data.world as World
    if (![w.x,w.y,w.v,w.vx,w.dir,w.pose].every(Number.isFinite)) return null
    return {
      version: 1,
      stageIndex: data.stageIndex as number,
      keysWon: data.keysWon.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < 4),
      checkpointX: stageLayouts[data.stageIndex as number].checkpointPositions.includes(data.checkpointX ?? -1) ? data.checkpointX as number : 70,
      world: { ...w, x: Math.max(20, Math.min(WORLD_WIDTH - 45, w.x)), y: Math.min(groundY, Math.max(0, w.y)), v: 0, vx: 0 },
      moveSpeed: [0.75,1,1.25].includes(data.moveSpeed ?? 1) ? data.moveSpeed as number : 1,
      finished: Boolean(data.finished),
      correctAnswers: Number.isInteger(data.correctAnswers) && (data.correctAnswers ?? -1) >= 0 ? data.correctAnswers : (data.finished ? 8 : ((data.stageIndex ?? 0) === 1 ? 4 + (data.keysWon?.length ?? 0) : (data.keysWon?.length ?? 0))),
      wrongAnswers: Number.isInteger(data.wrongAnswers) && (data.wrongAnswers ?? -1) >= 0 ? data.wrongAnswers : 0,
      savedAt: Number(data.savedAt) || Date.now(),
    }
  } catch {
    return null
  }
}

function Demo({ close }:{close:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null), stage=useRef<HTMLDivElement>(null)
  const saved=useRef(loadSavedGame()).current
  const keys=useRef(new Set<string>()), jump=useRef(false), world=useRef(saved?.world ?? initial())
  const gateTransitioning=useRef(false)
  const checkpoint=useRef(saved?.checkpointX ?? 70)
  const [checkpointX,setCheckpointX]=useState(saved?.checkpointX ?? 70)
  const [frame,setFrame]=useState(world.current), [stageIndex,setStageIndex]=useState(saved?.stageIndex ?? 0), [keysWon,setKeysWon]=useState<number[]>(saved?.keysWon ?? [])
  const [questionIndex,setQuestionIndex]=useState<number|null>(null), [feedback,setFeedback]=useState(saved ? 'Progress loaded. Continue your adventure!' : ''), [finished,setFinished]=useState(saved?.finished ?? false)
  const [correctAnswers,setCorrectAnswers]=useState(saved?.correctAnswers ?? 0)
  const [wrongAnswers,setWrongAnswers]=useState(saved?.wrongAnswers ?? 0)
  const [keyEffect,setKeyEffect]=useState(false), [gateOpen,setGateOpen]=useState(false)
  const [paused,setPaused]=useState(false), [showSettings,setShowSettings]=useState(false), [moveSpeed,setMoveSpeed]=useState(saved?.moveSpeed ?? 1)
  const audioContext=useRef<AudioContext|null>(null)
  const sfxTimers=useRef<number[]>([])
  const [soundEnabled,setSoundEnabled]=useState(false)
  const [musicEnabled,setMusicEnabled]=useState(false)
  const fallingRocks = useRef<FallingRock[]>(createFallingRocks())
  const [rockSnapshot,setRockSnapshot] = useState<FallingRock[]>([])
  const tunnelGuards = useRef<TunnelGuard[]>(createTunnelGuards())
  const [guardSnapshot,setGuardSnapshot] = useState<TunnelGuard[]>([])
  useEffect(() => {
    gateTransitioning.current = false
    setGateOpen(false)
    fallingRocks.current = createFallingRocks()
    setRockSnapshot([])
    tunnelGuards.current = createTunnelGuards()
    setGuardSnapshot([])
  }, [stageIndex])
  useEffect(()=>{
    if(keysWon.length!==4)return
    setGateOpen(true)
    playSfx('stage')
  },[keysWon.length,stageIndex])

  const getAudioContext=()=>{
    if(!audioContext.current){
      const AudioCtor=window.AudioContext
      audioContext.current=new AudioCtor()
    }
    if(audioContext.current.state==='suspended') void audioContext.current.resume()
    return audioContext.current
  }
  const playTone=(frequency:number,duration=0.12,volume=0.035,wave:OscillatorType='square',force=false)=>{
    if(!soundEnabled&&!force)return
    try{
      const context=getAudioContext(), oscillator=context.createOscillator(), gain=context.createGain()
      oscillator.type=wave
      oscillator.frequency.setValueAtTime(frequency,context.currentTime)
      gain.gain.setValueAtTime(0.0001,context.currentTime)
      gain.gain.exponentialRampToValueAtTime(volume,context.currentTime+0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001,context.currentTime+duration)
      oscillator.connect(gain);gain.connect(context.destination)
      oscillator.start();oscillator.stop(context.currentTime+duration+0.025)
    }catch{/* Audio may be unavailable; gameplay must continue without it. */}
  }
  const playSfx=(kind:'jump'|'npc'|'correct'|'wrong'|'checkpoint'|'fall'|'stage'|'finish')=>{
    const patterns:Record<typeof kind,number[]>={jump:[440,660],npc:[520,780],correct:[660,880,1100],wrong:[220,165],checkpoint:[523,659,784],fall:[330,220],stage:[523,659,784,1047],finish:[659,784,988,1318]}
    // Hentikan rangkaian nada sebelumnya agar efek suara tidak saling menumpuk.
    sfxTimers.current.forEach(timer=>window.clearTimeout(timer))
    sfxTimers.current=[]
    patterns[kind].forEach((frequency,index)=>{
      const timer=window.setTimeout(()=>playTone(frequency,0.1,0.035,'square'),index*85)
      sfxTimers.current.push(timer)
    })
  }
  useEffect(()=>{
    // Musik berhenti sementara ketika permainan dijeda, popup pertanyaan terbuka,
    // atau layar kemenangan tampil. Musik akan lanjut otomatis saat bermain kembali.
    if(!musicEnabled||paused||questionIndex!==null||finished)return
    const villageMelody=[392,494,587,494,440,523,659,523,392,494,587,784,659,587,494,440]
    const tunnelMelody=[330,392,494,392,349,440,523,440,330,392,494,659,523,494,392,349]
    const melody=stageIndex===0?villageMelody:tunnelMelody
    let index=0
    const timer=window.setInterval(()=>{
      playTone(melody[index%melody.length],0.24,0.018,'triangle',true)
      index++
    },300)
    return()=>window.clearInterval(timer)
  },[musicEnabled,paused,questionIndex,finished,stageIndex])
  useEffect(()=>()=>{sfxTimers.current.forEach(timer=>window.clearTimeout(timer));void audioContext.current?.close();audioContext.current=null},[])
  const persistProgress=()=>{
    const snapshot: SavedGame = { version:1, stageIndex, keysWon, checkpointX:checkpoint.current, world:world.current, moveSpeed, finished, correctAnswers, wrongAnswers, savedAt:Date.now() }
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot)) } catch { /* Storage may be disabled or full; the game can still continue. */ }
  }
  const currentStage=gameStages[stageIndex], layout=stageLayouts[stageIndex], cameraX=Math.max(0,Math.min(WORLD_WIDTH-VIEW_WIDTH,frame.x-VIEW_WIDTH/2))
  useEffect(()=>{
    const timer=window.setTimeout(persistProgress, 300)
    return ()=>window.clearTimeout(timer)
  }, [frame, stageIndex, keysWon, checkpointX, moveSpeed, finished, correctAnswers, wrongAnswers])
  useEffect(()=>{
    const saveBeforeLeaving=()=>persistProgress()
    window.addEventListener('beforeunload', saveBeforeLeaving)
    return ()=>window.removeEventListener('beforeunload', saveBeforeLeaving)
  }, [stageIndex, keysWon, checkpointX, moveSpeed, finished, correctAnswers, wrongAnswers])
  useEffect(()=>{
    const modal=dialog.current
    modal?.showModal()
    stage.current?.focus()
    return () => modal?.close()
  },[])
  useEffect(()=>{
    const surface = questionIndex!==null ? '#question-title' : finished ? '#victory-title' : paused ? undefined : null
    if(surface) dialog.current?.querySelector<HTMLElement>(`${surface} ~ div button, ${surface} ~ button`)?.focus()
    else if(surface===null) stage.current?.focus()
  },[questionIndex,finished,paused])
  useEffect(()=>{
    const down=(e:KeyboardEvent)=>{
      if(e.code==='Escape'||e.code==='KeyP'){
        e.preventDefault()
        if(questionIndex===null&&!finished){setPaused(value=>!value);keys.current.clear();jump.current=false}
        return
      }
      if(paused||questionIndex!==null||finished||!['ArrowLeft','ArrowRight','ArrowUp','KeyA','KeyD','KeyW','Space','KeyE'].includes(e.code)||(e.code==='Space'&&e.target instanceof HTMLButtonElement)) return
      e.preventDefault(); keys.current.add(e.code)
      if(!e.repeat&&['ArrowUp','KeyW','Space'].includes(e.code)) jump.current=true
      if(!e.repeat&&e.code==='KeyE'&&questionIndex===null&&!finished){
        const nearest=layout.npcPositions.findIndex((x,i)=>!keysWon.includes(i)&&Math.abs(world.current.x-x)<85)
        if(nearest>=0){playSfx('npc');setQuestionIndex(nearest);setFeedback('')}
      }
    }
    const up=(e:KeyboardEvent)=>keys.current.delete(e.code), clear=()=>{keys.current.clear();jump.current=false}
    window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear)
    let request=0,last=0
    const tick=(time:number)=>{
      const dt=last?Math.min((time-last)/16.67,1.8):1;last=time;const w=world.current
      if(!paused&&questionIndex===null&&!finished){
        const movement=Number(keys.current.has('ArrowRight')||keys.current.has('KeyD'))-Number(keys.current.has('ArrowLeft')||keys.current.has('KeyA'))
        let vx=w.vx
        if(movement) vx=Math.max(-4.2*moveSpeed,Math.min(4.2*moveSpeed,vx+movement*.55*moveSpeed*dt)); else vx*=Math.pow(.78,dt)
        if(Math.abs(vx)<.06)vx=0
        const x=Math.max(20,Math.min(WORLD_WIDTH-45,w.x+vx*dt));if(x===20||x===WORLD_WIDTH-45)vx=0
        let v=w.v;if(jump.current&&v===0){v=-11.5;playSfx('jump')}jump.current=false;v+=.5*dt
        let y=w.y+v*dt
        const overGap=layout.gapZones.some(p=>x>p.x+4&&x<p.x+p.w-4)
        const surfaces=overGap?layout.platforms:[...layout.platforms,{x:0,y:groundY,w:WORLD_WIDTH}]
        for(const p of surfaces.sort((a,b)=>a.y-b.y)) if(v>=0&&w.y<=p.y&&y>=p.y&&x>=p.x-8&&x<=p.x+p.w+8){y=p.y;v=0;break}
        // Simpan checkpoint terakhir yang sudah dilewati pemain.
        const reached=layout.checkpointPositions.filter(point=>x>=point).at(-1) ?? 70
        if(reached>checkpoint.current){checkpoint.current=reached;setCheckpointX(reached);playSfx('checkpoint')}
        // Jika jatuh melewati dasar layar, kembalikan Rara ke checkpoint.
        let next={x,y,v,vx,dir:movement||(Math.abs(vx)>.35?Math.sign(vx):w.dir),pose:v!==0?2:Math.abs(vx)>.35&&Math.floor(time/105)%2?1:0}
        // Stage 2: batu memberi tanda bahaya sebelum jatuh dari langit-langit gua.
        if(stageIndex===1){
          let rockHit=false
          fallingRocks.current=fallingRocks.current.map(rock=>{
            const updated={...rock}
            const distance=Math.abs(x-rock.x)
            if(updated.phase==='idle'&&distance<145){updated.phase='warning';updated.timer=0}
            else if(updated.phase==='warning'){
              updated.timer+=dt*16.67
              if(updated.timer>=720){updated.phase='falling';updated.y=-30}
            }else if(updated.phase==='falling'){
              updated.y+=9.2*dt
              const playerTop=next.y-49, playerBottom=next.y+2
              if(Math.abs(x-updated.x)<29&&updated.y+25>=playerTop&&updated.y-25<=playerBottom){
                rockHit=true
                updated.phase='cooldown'
              }else if(updated.y>365){updated.phase='cooldown'}
            }else if(updated.phase==='cooldown'&&distance>270){
              updated.phase='idle';updated.y=-35;updated.timer=0
            }
            return updated
          })
          setRockSnapshot(fallingRocks.current.filter(rock=>rock.phase==='warning'||rock.phase==='falling'))
          if(rockHit){
            playSfx('fall')
            next={x:checkpoint.current,y:groundY,v:0,vx:0,dir:w.dir,pose:0}
            jump.current=false
            keys.current.clear()
          }
        }else if(rockSnapshot.length){setRockSnapshot([])}
        // Stage 2: penjaga terowongan berpatroli dan dapat dihindari dengan melompat.
        if(stageIndex===1){
          let guardHit=false
          tunnelGuards.current=tunnelGuards.current.map(guard=>{
            let nextX=guard.x+guard.dir*1.05*dt
            let nextDir=guard.dir
            if(nextX>=guard.max){nextX=guard.max;nextDir=-1}
            if(nextX<=guard.min){nextX=guard.min;nextDir=1}
            const updated={...guard,x:nextX,dir:nextDir}
            const horizontalDistance=Math.abs(next.x-updated.x)
            const playerTop=next.y-49
            const playerBottom=next.y+2
            if(horizontalDistance<30&&playerBottom>281&&playerTop<322){
              guardHit=true
            }
            return updated
          })
          setGuardSnapshot(tunnelGuards.current)
          if(guardHit){
            playSfx('fall')
            next={x:checkpoint.current,y:groundY,v:0,vx:0,dir:w.dir,pose:0}
            jump.current=false
            keys.current.clear()
          }
        }else if(guardSnapshot.length){setGuardSnapshot([])}
        if(y>410){playSfx('fall');next={x:checkpoint.current,y:groundY,v:0,vx:0,dir:w.dir,pose:0};jump.current=false;keys.current.clear()}
        // Setelah empat kunci terkumpul, Rara harus berjalan masuk ke gerbang.
        // Perpindahan stage/layar kemenangan baru terjadi setelah posisi Rara melewati ambang pintu.
        if(keysWon.length===4 && next.x>=WORLD_WIDTH-85 && !gateTransitioning.current){
          gateTransitioning.current=true
          next={...next,x:WORLD_WIDTH-70,v:0,vx:0,pose:0}
          world.current=next
          setFrame(next)
          keys.current.clear()
          jump.current=false
          setPaused(true)
          window.setTimeout(()=>{
            if(stageIndex===0){
              playSfx('stage')
              setStageIndex(1)
              setKeysWon([])
              setQuestionIndex(null)
              setFeedback('Stage 1 complete! Rara has entered the gate and reached the mountain tunnel.')
              checkpoint.current=70
              setCheckpointX(70)
              world.current=initial()
              setFrame(world.current)
              setPaused(false)
            }else{
              playSfx('finish')
              setFinished(true)
              setFeedback('Congratulations! Rara has entered the final gate and completed the legend of Rara Kandreman.')
              setPaused(false)
            }
          },700)
        }
        if(next.x!==w.x||next.y!==w.y||next.vx!==w.vx||next.pose!==w.pose)setFrame(next);world.current=next
      }
      request=requestAnimationFrame(tick)
    }
    request=requestAnimationFrame(tick)
    return()=>{cancelAnimationFrame(request);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear)}
  },[questionIndex,keysWon,finished,paused,moveSpeed,stageIndex,soundEnabled])
  const answerQuestion=(option:number)=>{
    if(questionIndex===null)return
    const q=currentStage.questions[questionIndex]
    if(option===q.answer){
      setCorrectAnswers(value=>Math.min(8,value+1))
      playSfx('correct')
      setKeyEffect(true)
      window.setTimeout(()=>setKeyEffect(false),1900)
      setKeysWon(prev=>[...prev,questionIndex])
      window.setTimeout(()=>setQuestionIndex(null),900)
      setFeedback(`Correct! You earned a key. ${q.explanation}`)
    } else {setWrongAnswers(value=>value+1);playSfx('wrong');setFeedback('Not quite. Try again! '+q.explanation)}
  }
  const reset=()=>{try{localStorage.removeItem(SAVE_KEY)}catch{};gateTransitioning.current=false;fallingRocks.current=createFallingRocks();setRockSnapshot([]);tunnelGuards.current=createTunnelGuards();setGuardSnapshot([]);world.current=initial();checkpoint.current=70;setCheckpointX(70);setFrame(world.current);setStageIndex(0);setKeysWon([]);setQuestionIndex(null);setFeedback('');setFinished(false);setCorrectAnswers(0);setWrongAnswers(0);setPaused(false);setShowSettings(false);keys.current.clear();stage.current?.focus()}
  const resume=()=>{setPaused(false);setShowSettings(false);keys.current.clear();stage.current?.focus()}
  const finalScore=Math.max(0,correctAnswers*100-wrongAnswers*10)
  const finalGrade=finalScore>=720?'Excellent!':finalScore>=600?'Great job!':finalScore>=400?'Good effort!':'Keep practicing!'
  const hudButton = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#74684a] bg-[#273b2d] text-[#f3dbad] hover:bg-[#3b5040] aria-pressed:border-[#f3c77d] aria-pressed:text-[#ffe0a1] disabled:opacity-50'
  return <dialog ref={dialog} style={{'--arena':'max(320px, calc((100dvh - 250px) * 740 / 385))'} as React.CSSProperties} onCancel={e=>{e.preventDefault();persistProgress();setPaused(true)}} aria-labelledby="demo-title" className="fixed inset-0 m-0 flex h-[100dvh] max-h-[100dvh] w-full max-w-none flex-col overflow-auto rounded-none border-0 bg-[#14221a] p-3 text-[#382a21] shadow-none sm:p-5 lg:p-6">
    <div className="mx-auto mb-3 flex w-full max-w-[var(--arena)] flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-xs font-bold tracking-[.16em] text-[#e9bd75]">CHAPTER 0{stageIndex+1} / 02</p><h2 id="demo-title" className="font-display text-2xl font-bold text-[#f9e5bc] sm:text-3xl">{currentStage.title}</h2><p className="mt-1 text-sm text-[#ded8bd]">{currentStage.description}</p></div><div className="flex flex-wrap gap-2"><button aria-pressed={soundEnabled} aria-label={soundEnabled?'Mute sound effects':'Enable sound effects'} title="Sound effects" onClick={()=>{setSoundEnabled(v=>!v)}} className={hudButton}><span aria-hidden="true">{soundEnabled?'🔊':'🔇'}</span></button><button aria-pressed={musicEnabled} aria-label={musicEnabled?'Mute music':'Enable music'} title="Music" onClick={()=>{setMusicEnabled(v=>!v)}} className={hudButton}><span aria-hidden="true">♫</span></button><button aria-label={paused?'Resume game':'Pause game'} title="Pause" onClick={()=>{setPaused(v=>!v);keys.current.clear();jump.current=false}} disabled={finished} className={hudButton}><span aria-hidden="true" className="text-lg font-black">{paused?'▶':'Ⅱ'}</span></button><button aria-label="Main menu options" title="Main menu options" onClick={()=>{persistProgress();setPaused(true)}} className={hudButton}><Icon name="close"/></button></div></div>
    <div role="status" className="mx-auto mb-3 flex w-full max-w-[var(--arena)] flex-wrap items-center gap-2 text-sm font-bold text-[#f4e8cc]">
      <span className="flex items-center gap-1.5 rounded-md border border-[#786142] bg-[#453721] px-3 py-1.5 text-[#ffe1a3]"><span aria-hidden="true">◆</span> Keys {keysWon.length}/4</span>
      <span className="rounded-md border border-[#54684d] bg-[#293d2d] px-3 py-1.5">Correct {correctAnswers}/8</span>
      <span className="rounded-md border border-[#54684d] bg-[#293d2d] px-3 py-1.5">Checkpoint {layout.checkpointPositions.indexOf(checkpointX)}/3</span>
      <span className="text-sm font-normal text-[#dbd1b7] sm:ml-auto">Autosave on this browser</span>
    </div>
    <div className="relative mx-auto w-full max-w-[var(--arena)] shrink-0"><div ref={stage} tabIndex={0} role="region" aria-label="Game arena" aria-describedby="demo-controls" className="overflow-hidden rounded-xl border-4 border-[#45382b] bg-[#283d2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94542a]"><Forest playing player={frame} cameraX={cameraX} keysWon={keysWon.length} collected={keysWon} stageIndex={stageIndex} rocks={rockSnapshot} guards={guardSnapshot} gateOpen={gateOpen}/>{keyEffect&&<div aria-hidden="true" className="pointer-events-none absolute z-[5]" style={{left:`${Math.max(7,Math.min(93,((frame.x-cameraX)/VIEW_WIDTH)*100))}%`,top:`${Math.max(12,Math.min(75,(frame.y/385)*100-18))}%`,transform:"translate(-50%,-50%)"}}><div className="relative grid size-20 place-items-center"><span className="absolute left-1 top-2 text-2xl text-[#fff0a6] animate-ping">✦</span><span className="absolute right-1 top-0 text-xl text-[#ffe08a] animate-pulse">✧</span><span className="absolute bottom-1 left-2 text-xl text-[#fff0a6] animate-bounce">✧</span><span className="absolute bottom-0 right-1 text-2xl text-[#ffe08a] animate-ping">✦</span><span className="relative grid size-12 place-items-center rounded-full border-2 border-[#fff0a6] bg-[#a66a35]/95 text-2xl shadow-[0_0_24px_8px_rgba(255,220,120,0.75)] animate-bounce">🔑</span></div></div>}</div>{paused&&<div className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[#17241edb] p-4 backdrop-blur-[2px]"><div className="w-full max-w-sm rounded-2xl border-2 border-[#d5b77e] bg-[#fff6e5] p-5 text-center shadow-2xl"><p className="font-mono text-xs font-black tracking-[.2em] text-[#986039]">GAME PAUSED</p><h3 className="mt-1 font-display text-3xl font-black">Pause</h3>{showSettings?<><p className="mt-3 text-sm font-semibold">Rara’s Movement Speed</p><div className="mt-2 grid grid-cols-3 gap-2">{[{value:.75,label:'Slow'},{value:1,label:'Normal'},{value:1.25,label:'Fast'}].map(item=><button key={item.value} onClick={()=>setMoveSpeed(item.value)} aria-pressed={moveSpeed===item.value} className={`min-h-10 rounded-lg border px-2 text-sm font-bold ${moveSpeed===item.value?'border-[#8e542d] bg-[#f0d49b]':'border-[#ddc9a8] bg-white'}`}>{item.label}</button>)}</div><button onClick={()=>setShowSettings(false)} className="mt-4 min-h-11 w-full rounded-lg bg-[#e8d7b8] px-4 font-bold">Back</button></>:<div className="mt-4 grid gap-2"><button onClick={resume} className="min-h-11 rounded-lg bg-[#a66a35] px-4 font-extrabold text-white hover:bg-[#89552b]">Resume</button><button onClick={()=>setShowSettings(true)} className="min-h-11 rounded-lg bg-[#e8d7b8] px-4 font-bold">Settings</button><button onClick={reset} className="min-h-11 rounded-lg bg-[#e8d7b8] px-4 font-bold">Restart</button><button onClick={()=>{persistProgress();close()}} className="min-h-11 rounded-lg bg-[#e8d7b8] px-4 font-bold">Return to Main Menu</button><button onClick={resume} className="min-h-11 rounded-lg bg-[#e8d7b8] px-4 font-bold">Return to Game</button></div>}<p className="mt-3 text-xs text-[#806b53]">Press P or Escape to pause / resume.</p></div></div>}</div>
    {questionIndex!==null&&<div className="fixed inset-0 z-50 grid place-items-center bg-[#17241edb] p-3 backdrop-blur-sm sm:p-5"><div role="dialog" aria-modal="true" aria-labelledby="question-title" className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#d9bd91] bg-[#fff1d5] p-4 shadow-2xl sm:p-6"><div className="mb-3 flex items-center justify-between gap-3"><p className="font-mono text-xs font-bold tracking-widest text-[#986039]">CHALLENGE {questionIndex+1} · QUESTION</p><span className="shrink-0 rounded-full bg-[#f0dfbd] px-3 py-1 text-xs font-bold text-[#76502b]">{keysWon.length}/4 KEYS</span></div><h3 id="question-title" className="mb-4 text-lg font-extrabold leading-snug sm:text-xl">{currentStage.questions[questionIndex].question}</h3><div className="grid gap-2 sm:grid-cols-2">{currentStage.questions[questionIndex].options.map((option,i)=><button key={option} onClick={()=>answerQuestion(i)} disabled={feedback.startsWith('Correct!')} className="min-h-12 rounded-lg border border-[#d8c3a2] bg-[#fffaf0] px-3 py-3 text-left text-sm font-semibold leading-snug hover:bg-[#f5dfb9] disabled:opacity-60">{String.fromCharCode(65+i)}. {option}</button>)}</div>{feedback&&<p aria-live="polite" className={`mt-4 rounded-lg p-3 text-sm font-semibold ${feedback.startsWith('Correct!')?'bg-[#e4efcf] text-[#35532e]':'bg-[#f5dfbd] text-[#674523]'}`}>{feedback}</p>}</div></div>}
    {finished&&<div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-[#14251edb] p-3 backdrop-blur-md sm:p-5">
      <div role="dialog" aria-modal="true" aria-labelledby="victory-title" className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border-4 border-[#e7c477] bg-gradient-to-b from-[#fff4cf] via-[#f8e6b9] to-[#dce9cf] p-5 text-center shadow-[0_0_70px_12px_rgba(255,215,120,0.35)] sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute left-[8%] top-[12%] animate-bounce text-3xl text-[#d69a36]">✦</span>
          <span className="absolute right-[9%] top-[18%] animate-pulse text-4xl text-[#c58b36]">✧</span>
          <span className="absolute left-[18%] bottom-[16%] animate-pulse text-2xl text-[#b67b35]">✦</span>
          <span className="absolute right-[17%] bottom-[12%] animate-bounce text-3xl text-[#b67b35]">✧</span>
          <span className="absolute left-[48%] top-[5%] animate-ping text-xl text-[#d49b3f]">✦</span>
        </div>
        <div className="relative">
          <p className="font-mono text-xs font-black tracking-[.22em] text-[#76502b]">VICTORY · THE LEGEND IS COMPLETE</p>
          <div className="mx-auto my-3 grid size-28 place-items-center rounded-full border-4 border-[#d5a84e] bg-[#fff9e8] shadow-[0_0_35px_8px_rgba(245,198,91,0.55)] animate-bounce sm:size-32">
            <span className="text-7xl" aria-hidden="true">🏆</span>
          </div>
          <h3 id="victory-title" className="text-3xl font-black leading-tight text-[#31513a] sm:text-5xl">YOU SAVED<br/>MOUNT MANGGE!</h3>
          <p className="mt-2 text-lg font-extrabold text-[#86552e]">Congratulations, Hero!</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#594832]">{feedback}</p>
          <div className="my-4 flex flex-wrap items-center justify-center gap-2 text-2xl" aria-label="Celebration">🌟 🎉 🌸 🎊 🌟</div>
          <div className="mx-auto mt-3 grid max-w-lg grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl border border-[#d9c69e] bg-white/75 p-3"><p className="text-xs font-semibold text-[#725d43]">FINAL SCORE</p><p className="mt-1 text-2xl font-black tabular-nums">{finalScore}</p><p className="text-xs">/ 800</p></div>
            <div className="rounded-xl border border-[#d9c69e] bg-white/75 p-3"><p className="text-xs font-semibold text-[#725d43]">CORRECT</p><p className="mt-1 text-2xl font-black tabular-nums">{correctAnswers}</p><p className="text-xs">/ 8 answers</p></div>
            <div className="rounded-xl border border-[#d9c69e] bg-white/75 p-3"><p className="text-xs font-semibold text-[#725d43]">WRONG TRIES</p><p className="mt-1 text-2xl font-black tabular-nums">{wrongAnswers}</p><p className="text-xs">attempts</p></div>
            <div className="rounded-xl border border-[#d9c69e] bg-white/75 p-3"><p className="text-xs font-semibold text-[#725d43]">GRADE</p><p className="mt-1 text-lg font-black">{finalGrade}</p></div>
          </div>
          <p className="mt-3 text-xs text-[#6e5847]">Scoring: +100 for each correct answer and −10 for each incorrect attempt (minimum score: 0).</p>
          <button onClick={reset} className="mt-5 min-h-12 rounded-xl border-2 border-[#754a2b] bg-[#a66a35] px-8 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#89552b]">Play Again ↻</button>
        </div>
      </div>
    </div>}
    <div className="mx-auto mt-3 flex w-full max-w-[var(--arena)] flex-wrap items-center justify-between gap-3"><p id="demo-controls" className="text-sm text-[#e2dac1]">← → / A D: Move · Space / ↑: Jump · E: Talk · P / Esc: Pause</p><div className="flex gap-2"><button className="min-h-11 cursor-pointer rounded-lg border border-[#74684a] bg-[#273b2d] px-4 text-sm font-bold text-[#f4e8cc] hover:bg-[#3b5040]" onClick={()=>{persistProgress();setPaused(true)}}>Game Options</button></div></div>
  </dialog>
}

function CoverArt() {
  const id = useId()
  return <div aria-hidden="true" className="relative isolate min-h-[320px] overflow-hidden bg-[#26382a] md:min-h-[520px]">
    <svg viewBox="0 0 620 550" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}sky`} x2="0" y2="1"><stop stopColor="#253e34"/><stop offset=".72" stopColor="#8a9362"/><stop offset="1" stopColor="#d2b276"/></linearGradient>
        <linearGradient id={`${id}sun`} x2="0" y2="1"><stop stopColor="#ffe1a0"/><stop offset="1" stopColor="#daa259"/></linearGradient>
        <pattern id={`${id}grain`} width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#ffebae" opacity=".24"/></pattern>
      </defs>
      <path d="M0 0h620v550H0z" fill={`url(#${id}sky)`}/>
      <circle cx="332" cy="204" r="147" fill="none" stroke="#ebbe77" opacity=".32"/>
      <circle cx="332" cy="204" r="133" fill="none" stroke="#ebbe77" opacity=".65"/>
      <circle cx="332" cy="204" r="122" fill={`url(#${id}sun)`}/>
      <path fill="#a8a375" d="M0 292l85-40 30-24 29 5 92-86 41 22 18-8 46 32 28 8 69 48 43-47 21 7 61-42 57 35v170H0Z"/>
      <path fill="#77845d" d="m0 316 71-25 53 3 66-42 32 3 80-54 32 12 20-4 74 69 47-11 56 30 89-37v140H0Z"/>
      <path fill="#586d4e" d="M0 338c90-22 139 3 221-33s113-36 180-12 128 17 219-12v150H0Z"/>
      <path fill="#3b573e" d="M0 361c123 13 192-25 271-24s153 44 349-22v150H0Z"/>
      <path fill="#73915a" d="M0 392c118 13 155-39 260-42 83-2 177 45 360 7v83H0Z"/>
      <path fill="none" stroke="#b6a963" strokeWidth="3" opacity=".55" d="M0 401c129 9 177-48 272-44 82 4 163 46 348 10M0 416c130 9 181-49 273-46 82 3 173 46 347 11"/>
      <g opacity=".86"><VillageHouse x={118} y={341} scale={.78}/><VillageHouse x={183} y={333} scale={.44}/><VillageHouse x={527} y={339} scale={.65}/></g>
      {[22,73,485,571,610].map((x,i) => <Tree key={x} x={x} y={396+i%2*10} scale={i%2?.76:1.05}/>)}
      <path fill="#283f30" d="M0 432q85-31 157-8t141 0q65-25 145 2t177-5v129H0Z"/>
      <path fill="#1d3328" d="M0 477q106-22 189 2t145-2q79-23 158 8t128-13v78H0Z"/>
      <path fill="none" stroke="#4c6444" strokeWidth="3" d="M0 469q112-25 190 1t140 2q87-24 167 6t123-13"/>
      <path fill="#1d352b" d="M0 0h160l-22 17-39 7-24 23-41 5-16 22-18 7zm620 0H486l27 17 25 5 20 17 26 9 18 31 18 5z"/>
      <path fill="none" stroke="#536346" strokeWidth="2" d="M73 40v51l-13 15v31m36-106v44l13 14v19m431-77v51l12 11v37m38-74v45l-13 15v27"/>
      {[[55,162],[113,117],[164,206],[226,97],[325,54],[415,97],[493,168],[551,154],[457,244],[526,292],[110,283],[168,437],[493,437],[550,407]].map(([x,y],i) => <path key={x} fill={i%3?'#ebc379':'#fff1b3'} opacity={i%2?.68:.95} d={`M${x} ${y-4}l1.3 3 3 1-3 1-1.3 3-1.3-3-3-1 3-1Z`}/>)}
      <path d="M0 0h620v550H0z" fill={`url(#${id}grain)`}/>
    </svg>
    <div className="absolute inset-0 bg-gradient-to-t from-[#12251d] via-transparent to-transparent"/>
    <div className="absolute inset-x-0 bottom-[12%] mx-auto h-[72%] w-[57%] max-w-[310px] drop-shadow-[0_12px_13px_#102318]"><Rara/></div>
    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 border-t border-[#dac18a]/40 pt-3 font-mono text-xs font-bold tracking-widest text-[#fff0c8] sm:right-6 sm:bottom-6 sm:left-6"><span>THE MANGGE VALLEY</span><span>01 / 02</span></div>
  </div>
}


const secretMessage = [
  'From all of us to all of you,',
  'thank you so much for your',
  'time and support.',
  'We hope you enjoyed the journey.',
]
const [bouquetInk, ...bouquetLines] = bouquet.trimEnd().split('\n')
const bouquetPalette = bouquetInk.split(' ')
const bouquetArt = bouquetLines.map((line) => {
  const runs: { x: number; color: string; text: string }[] = []
  for (let i = 0; i < line.length; i += 2) {
    if (line[i] === ' ') continue
    const color = bouquetPalette[Number(line[i])]
    const last = runs[runs.length - 1]
    if (last?.color === color && last.x + last.text.length === i / 2) last.text += line[i + 1]
    else runs.push({ x: i / 2, color, text: line[i + 1] })
  }
  return runs
})
function secretNoise(n: number) {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return value - Math.floor(value)
}
const secretStars = Array.from({ length: 180 }, (_, i) => ({
  x: secretNoise(i * 4) * 100, y: secretNoise(i * 4 + 1) * 100,
  light: secretNoise(i * 4 + 2), cross: i % 29 === 0,
}))
function SecretEnding({ onBack }: { onBack: () => void }) {
  const [paused, setPaused] = useState(false)
  return <main className="fixed inset-0 z-[100] flex min-h-screen flex-col overflow-y-auto bg-[#070611] font-mono text-[#e8dfea]" style={{ backgroundImage: 'radial-gradient(ellipse at 49% 47%,#2a142f 0%,transparent 48%),radial-gradient(ellipse at 80% 65%,#171537 0%,transparent 51%),radial-gradient(ellipse at 23% 37%,#13152c 0%,transparent 51%)' }}>
    <style>{`@keyframes secret-orbit{0%,100%{transform:translate3d(-1%,0,0) rotateX(4deg) rotateY(-17deg) rotateZ(-4deg)}25%{transform:translate3d(1%,-3.2%,25px) rotateX(8deg) rotateY(0deg) rotateZ(-1deg)}50%{transform:translate3d(1.6%,0,0) rotateX(-4deg) rotateY(19deg) rotateZ(4deg)}75%{transform:translate3d(-.5%,2.7%,-24px) rotateX(-8deg) rotateY(0deg) rotateZ(0deg)}}@media(prefers-reduced-motion:reduce){.secret-bouquet{animation:none!important}}`}</style>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
      {secretStars.map(({ x, y, light, cross }, i) => <span key={i} className={cross ? 'absolute -translate-1/2 text-sm leading-none text-[#f1c5d6]' : 'absolute rounded-full bg-[#d8c8fa]'} style={{ left: `${x}%`, top: `${y}%`, opacity: cross ? .62 : .2 + light * .63, width: cross ? undefined : light > .92 ? 2 : 1, height: cross ? undefined : light > .92 ? 2 : 1 }}>{cross ? '+' : null}</span>)}
    </div>
    <section className="relative z-10 px-6 pt-6 text-sm leading-6 sm:px-9 sm:pt-9 lg:absolute lg:left-0 lg:top-0 lg:px-12 lg:pt-11">
      <h1 className="font-semibold tracking-[.045em] text-[#ffc0d5]">THANK YOU FOR PLAYING!</h1>
      <p className="mt-2.5">{secretMessage.map(line => <span key={line} className="block">{line}</span>)}</p>
      <p className="mt-2 text-[#ffc0d5]">- Cellcius, Yomink, Plecek</p>
    </section>
    <figure className="relative z-10 grid flex-1 place-items-center py-8">
      <button type="button" aria-label="Pause the floating ASCII rose bouquet" aria-pressed={paused} onClick={() => setPaused(value => !value)} className="relative block aspect-[630/546] w-[min(92vw,90svh,720px)] cursor-pointer rounded-3xl [perspective:850px]">
        <span aria-hidden="true" className="absolute inset-0 block [transform-style:preserve-3d] secret-bouquet" style={{ animation: 'secret-orbit 12s ease-in-out infinite', animationPlayState: paused ? 'paused' : 'running' }}>
          <svg viewBox="0 0 630 546" className="absolute inset-0 h-full w-full opacity-50 [filter:brightness(.38)_saturate(1.35)] [transform:translateZ(-16px)]"><use href="#secret-rose-glyphs" /></svg>
          <svg viewBox="0 0 630 546" className="absolute inset-0 h-full w-full opacity-65 [filter:brightness(.58)] [transform:translateZ(-8px)]"><use href="#secret-rose-glyphs" /></svg>
          <svg viewBox="0 0 630 546" className="absolute inset-0 h-full w-full">
            <g id="secret-rose-glyphs" xmlSpace="preserve" fontFamily="'IBM Plex Mono', monospace" fontSize="8.3" fontWeight="600">
              {bouquetArt.map((row, y) => <text key={y} y={y * 7.8 + 7}>{row.map(({ x, color, text }) => <tspan key={x} x={x * 5} fill={color}>{text}</tspan>)}</text>)}
            </g>
          </svg>
        </span>
      </button>
    </figure>
    <div className="relative z-10 px-6 pb-7 text-center">
      <button onClick={onBack} className="min-h-11 rounded-lg border border-[#e8b9d0]/60 bg-[#28182f]/80 px-6 text-sm font-bold text-[#ffe0ed] transition hover:bg-[#43233f]">Back to Credits</button>
      <p className="mt-3 text-xs text-[#bca9c9]">Thank you for being part of our journey.</p>
    </div>
  </main>
}

function MainMenu({ onPlay }: { onPlay: () => void }) {
  const [panel, setPanel] = useState<'how' | 'credits' | null>(null)
  const [secretEnding, setSecretEnding] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const saved = loadSavedGame()
  const open = (kind: 'how' | 'credits', trigger: HTMLButtonElement) => { opener.current = trigger; setPanel(kind) }
  const close = () => { setPanel(null); requestAnimationFrame(() => opener.current?.focus()) }
  useEffect(() => {
    const current = modal.current
    if (panel) current?.showModal()
    return () => current?.close()
  }, [panel])

  return <div className="min-h-screen bg-[#101b16] text-[#f8ebd1]">
    <header className="border-b border-[#3f4a37] bg-[#16221b]">
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-3 sm:px-9">
        <div className="flex min-h-11 items-center gap-3"><span className="grid size-10 place-items-center rounded-lg border border-[#77633c] bg-[#2c3123] text-[#f0c779]"><Icon name="spark" size={20}/></span><span className="font-display text-lg font-bold">Rara Kandreman</span></div>
        <nav aria-label="Game information" className="flex items-center gap-1 sm:gap-3">
          <button onClick={e => open('how',e.currentTarget)} className="min-h-11 cursor-pointer rounded-md px-3 text-sm font-bold text-[#f0e3c7] hover:bg-[#344234]">How to Play</button>
          <button onClick={e => open('credits',e.currentTarget)} className="min-h-11 cursor-pointer rounded-md px-3 text-sm font-bold text-[#f0e3c7] hover:bg-[#344234]">Credits</button>
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-[1340px] px-5 pt-6 pb-8 sm:px-9 sm:pt-9">
      <section aria-labelledby="game-title" className="overflow-hidden rounded-2xl border border-[#686247] bg-[#1a2920] shadow-[0_16px_55px_#080f0b] md:grid md:grid-cols-[.94fr_1.06fr]">
        <div className="relative flex flex-col justify-center bg-[radial-gradient(ellipse_at_bottom_left,#2d3b2c,transparent_78%)] px-6 py-9 sm:px-10 md:px-11 lg:px-14">
          <div aria-hidden="true" className="mb-6 flex items-center gap-2 text-[#e7bb72]"><span className="h-px w-12 bg-[#8b734c]"/><Icon name="spark" size={14}/><span className="h-px w-3 bg-[#8b734c]"/></div>
          <p className="font-mono text-xs font-bold tracking-[.17em] text-[#ebc88c]">A PONOROGO FOLKTALE</p>
          <h1 id="game-title" className="mt-3 font-display text-[clamp(2.45rem,5.8vw,5.2rem)] leading-[.99] font-bold tracking-[-.055em]">Rara<br className="hidden md:block"/> <span className="text-[#f4ce89]">Kandreman</span></h1>
          <p className="mt-4 font-display text-xl font-semibold text-[#f8e7c6] sm:text-2xl">The Legend of Mount Mangge</p>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#e0d7bf]">Cross the village rivers, explore the mountain tunnel, and earn keys by answering questions about Rara’s legend.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onPlay} className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-[#ffe0a4] bg-[#efc77e] px-5 font-extrabold text-[#2b2116] shadow-[0_3px_0_#80653f] hover:bg-[#ffdb9b]"><Icon name="play" size={16}/>{saved ? 'Continue Adventure' : 'Play Game'}</button>
            <button onClick={e => open('how',e.currentTarget)} className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-[#857958] px-4 text-sm font-bold text-[#f5e8cd] hover:bg-[#394437]">How to Play</button>
          </div>
        </div>
        <CoverArt/>
      </section>
      <section aria-labelledby="chapter-title" className="mt-7">
        <h2 id="chapter-title" className="mb-3 font-display text-xl font-semibold text-[#f6e5c5] sm:text-2xl">The Journey</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {gameStages.map((chapter,i) => <li key={chapter.id} className="flex items-center gap-4 rounded-xl border border-[#475441] bg-[#1b2a20] p-3.5 sm:px-5">
            <span className={`grid size-12 shrink-0 place-items-center rounded-lg border font-display text-lg font-bold ${i === 0 ? 'border-[#78845a] bg-[#374b35] text-[#f0dfa5]' : 'border-[#807052] bg-[#404031] text-[#f4d799]'}`}>0{chapter.id}</span>
            <div><h3 className="font-display text-lg font-semibold text-[#f9e9cd]">{chapter.title}</h3><p className="mt-1 text-sm text-[#d7d4bb]">{i === 0 ? 'Village paths, river crossings, and four encounters.' : 'Lantern-lit passages, falling rocks, and the final gate.'}</p></div>
          </li>)}
        </ol>
      </section>
    </main>

    {panel && <dialog ref={modal} aria-labelledby="menu-panel-title" onCancel={e => { e.preventDefault(); close() }} className="fixed inset-0 m-auto max-h-[92dvh] w-[min(92vw,540px)] max-w-none overflow-auto rounded-2xl border border-[#b99761] bg-[#fff1d5] p-6 text-[#382a21] shadow-2xl backdrop:bg-[#102019dc] backdrop:backdrop-blur-sm sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-black tracking-widest text-[#986039]">RARA KANDREMAN</p>
            <h2 id="menu-panel-title" className="mt-1 text-2xl font-black text-[#31513a]">{panel === 'how' ? 'How to Play' : 'Credits'}</h2>
          </div>
          <button onClick={close} aria-label="Close" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-[#ead8b8] text-[#65452c]"><Icon name="close"/></button>
        </div>
        {panel === 'how' ? <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#594832]">
          <p>Explore two stages and meet four NPCs in each stage to answer questions.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><b>← →</b> or <b>A / D</b>: move left and right.</li>
            <li><b>Space</b> or <b>↑</b>: jump over gaps and obstacles.</li>
            <li><b>E</b>: talk to an NPC when you are nearby.</li>
            <li>Answer questions correctly to earn keys.</li>
            <li>Collect all four keys, then enter the gate to continue to the next stage.</li>
            <li><b>P</b> or <b>Esc</b>: pause the game.</li>
          </ul>
        </div> : <div className="mt-5 max-h-[62vh] space-y-4 overflow-y-auto pr-1 text-sm leading-relaxed text-[#594832]">
          <div>
            <p className="font-bold text-[#31513a]">Rara Kandreman: The Legend of Mount Mangge</p>
            <p className="mt-1">An educational adventure game inspired by the legend of Rara Kandreman and Mount Mangge.</p>
          </div>

          <div className="rounded-xl border border-[#ddc9a8] bg-white/60 p-4">
            <p className="font-extrabold text-[#31513a]">Development Team</p>
            <div className="mt-3 space-y-2">
              <p><b>Salsabilla</b> — Game Design and Theme Ideas</p>
              <p><b>Nayla</b> — Brainstorming Story</p>
              <p><b>Aqila</b> — Brainstorming Story</p>
              <p><b>Cellcius</b> — Game Creator</p>
              <p><b>Yomink</b> — Level and Obstacle Design</p>
              <p><b>Plecek</b> — Bila’s Enemy</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#ddc9a8] bg-white/60 p-4">
            <p className="font-extrabold text-[#31513a]">Academic Information</p>
            <p className="mt-2">Faculty of Education, Technology, and Humanities</p>
            <p>English Language Education</p>
            <p>Class A</p>
          </div>

          <div>
            <p className="font-extrabold text-[#31513a]">Our Educational Purpose</p>
            <p className="mt-1">This game was created to make learning fun, engaging, and meaningful for children. Through an interactive adventure, colorful environments, and enjoyable challenges, children are encouraged to explore, think critically, solve problems, and learn new things while playing. We hope this game inspires curiosity, builds confidence, and shows that learning can be an exciting journey.</p>
          </div>
          <p className="border-t border-[#ddc9a8] pt-3 text-center text-xs font-semibold text-[#806b53]">Made with creativity, teamwork, and a love for learning.</p>
          <button onClick={() => { setPanel(null); setSecretEnding(true) }} className="w-full rounded-xl border border-[#b98aaf] bg-[#30213a] px-4 py-3 text-sm font-extrabold tracking-wide text-[#ffe0ed] shadow-sm transition hover:bg-[#49304f]">✦ Unlock the Secret Ending ✦</button>
        </div>}
        <button onClick={close} className="mt-6 min-h-11 w-full cursor-pointer rounded-lg bg-[#855027] px-5 font-extrabold text-white hover:bg-[#70401e]">Back to Menu</button>
    </dialog>}
    {secretEnding && <SecretEnding onBack={() => { setSecretEnding(false); setPanel('credits') }} />}
  </div>
}

export default function App() {
  const [started, setStarted] = useState(false)
  return started ? <Demo close={() => setStarted(false)} /> : <MainMenu onPlay={() => setStarted(true)} />
}
