import { useId } from 'react'
import Box from '@mui/material/Box'

// 사진 대신 쓰는 캠핑 풍경 일러스트. 같은 seed면 항상 같은 그림이 나온다.
// 일러스트 고유의 색이라 테마 토큰 대신 여기서 정의한다.
const PALETTES = {
  dawn: { skyTop: '#F3C3A4', skyBottom: '#FBE6D2', sun: '#FFF3DC', far: '#C7A2A1', near: '#8D7683', ground: '#4E6A52', tree: '#2F4A37', water: '#E9C9C0' },
  day: { skyTop: '#93C4DD', skyBottom: '#E3F0F1', sun: '#FFF6D6', far: '#9CB7AE', near: '#6B937F', ground: '#5B875C', tree: '#2E5B3E', water: '#8FBFCF' },
  dusk: { skyTop: '#D9835A', skyBottom: '#F5C495', sun: '#FFE2B0', far: '#9C626A', near: '#674257', ground: '#3D4939', tree: '#222F1F', water: '#C98C7A' },
  night: { skyTop: '#121A2B', skyBottom: '#2B3550', sun: '#F3EAC6', far: '#2C394F', near: '#1E293B', ground: '#1A2921', tree: '#0E1913', water: '#25314A' },
}

const SAND = '#E8D6B5'
const TENTS = ['#E2631F', '#EFE6D8', '#3E7A57', '#D9A441']
const FIRE = { outer: '#F28A4C', inner: '#FFD27A', log: '#6B4429' }

function random(seed) {
  let a = seed * 9301 + 49297
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 들쭉날쭉한 능선
function ridge(rand, base, amplitude, step) {
  let path = `M0 300 L0 ${base - rand() * amplitude}`
  for (let x = step; x <= 400; x += step) path += ` L${x} ${base - rand() * amplitude}`
  return `${path} L400 300 Z`
}

function pine(x, y, height, color) {
  const w = height * 0.5
  return (
    <g key={`${x}-${y}`} fill={color}>
      <rect x={x - 1.5} y={y - 4} width="3" height="6" />
      <path d={`M${x} ${y - height} L${x + w * 0.6} ${y - height * 0.45} L${x - w * 0.6} ${y - height * 0.45} Z`} />
      <path d={`M${x} ${y - height * 0.7} L${x + w} ${y - 2} L${x - w} ${y - 2} Z`} />
    </g>
  )
}

function Fire({ x, y, scale = 1, glowId }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-10" r="46" fill={`url(#${glowId})`} />
      <rect x="-16" y="-4" width="32" height="6" rx="3" fill={FIRE.log} transform="rotate(14)" />
      <rect x="-16" y="-4" width="32" height="6" rx="3" fill={FIRE.log} transform="rotate(-14)" />
      <path d="M0 -34 C10 -22 14 -14 10 -4 L-10 -4 C-14 -14 -8 -20 0 -34 Z" fill={FIRE.outer} />
      <path d="M1 -22 C6 -15 7 -10 5 -4 L-5 -4 C-7 -10 -4 -14 1 -22 Z" fill={FIRE.inner} />
    </g>
  )
}

function Subject({ type, palette, tent, glowId, night }) {
  if (type === 'tent') {
    return (
      <g>
        <path d="M148 270 L200 204 L252 270 Z" fill={tent} />
        <path d="M200 204 L252 270 L232 270 Z" fill="#000" opacity="0.12" />
        <path d="M200 218 L186 270 L214 270 Z" fill="#000" opacity="0.35" />
        {night && <path d="M200 226 L190 270 L210 270 Z" fill={FIRE.inner} opacity="0.55" />}
        {night && <Fire x={292} y={276} scale={0.6} glowId={glowId} />}
      </g>
    )
  }
  if (type === 'van') {
    return (
      <g>
        <rect x="128" y="214" width="144" height="46" rx="14" fill={tent} />
        <rect x="128" y="236" width="144" height="10" fill="#000" opacity="0.08" />
        <rect x="146" y="222" width="34" height="16" rx="4" fill={palette.skyBottom} opacity="0.9" />
        <rect x="186" y="222" width="34" height="16" rx="4" fill={palette.skyBottom} opacity="0.9" />
        <rect x="226" y="222" width="30" height="16" rx="4" fill={night ? FIRE.inner : palette.skyBottom} opacity="0.9" />
        <circle cx="160" cy="262" r="11" fill="#2A2A2A" />
        <circle cx="240" cy="262" r="11" fill="#2A2A2A" />
        <circle cx="160" cy="262" r="4" fill="#9A9A9A" />
        <circle cx="240" cy="262" r="4" fill="#9A9A9A" />
      </g>
    )
  }
  if (type === 'pack') {
    return (
      <g>
        <rect x="178" y="210" width="44" height="60" rx="14" fill={tent} />
        <rect x="186" y="236" width="28" height="22" rx="6" fill="#000" opacity="0.18" />
        <rect x="182" y="204" width="36" height="12" rx="6" fill={SAND} />
        <path d="M240 270 L262 206" stroke="#5A5A5A" strokeWidth="3" strokeLinecap="round" />
      </g>
    )
  }
  if (type === 'pot') {
    return (
      <g>
        <Fire x={200} y={276} glowId={glowId} />
        <path d="M172 226 L228 226 L224 250 Q200 258 176 250 Z" fill="#3A3A3A" />
        <rect x="168" y="220" width="64" height="8" rx="4" fill="#4A4A4A" />
        <path d="M184 220 Q200 200 216 220" stroke="#4A4A4A" strokeWidth="3" fill="none" />
        <path d="M190 212 q4 -8 0 -14 M204 210 q4 -8 0 -14" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.5" />
      </g>
    )
  }
  if (type === 'fire') return <Fire x={200} y={274} scale={1.4} glowId={glowId} />
  return null
}

// align: 넓은 화면에서 잘릴 때 기준. bottom이면 땅과 텐트가 보이도록 아래를 맞춘다.
function SceneArt({ scene = 'forest', time = 'day', subject = 'none', seed = 1, label = '캠핑 풍경 일러스트', align = 'center', sx }) {
  const id = useId().replace(/:/g, '')
  const palette = PALETTES[time] ?? PALETTES.day
  const rand = random(seed)
  const night = time === 'night'
  const water = scene === 'lake' || scene === 'sea'
  const sunX = 70 + rand() * 260
  const tent = TENTS[Math.floor(rand() * TENTS.length)]

  const treeCount = { forest: 18, mountain: 6, lake: 8, valley: 10, sea: 0 }[scene] ?? 8
  const trees = Array.from({ length: treeCount }, () => {
    const y = water ? 252 + rand() * 14 : 236 + rand() * 30
    let x = rand() * 400
    if (subject !== 'none' && x > 130 && x < 270) x = x < 200 ? x - 90 : x + 90
    return { x, y, height: 26 + (y - 236) * 1.4 + rand() * 18 }
  }).sort((a, b) => a.y - b.y)

  const stars = night ? Array.from({ length: 36 }, () => [rand() * 400, rand() * 150, 0.6 + rand() * 1.2]) : []
  const farBase = scene === 'mountain' ? 170 : 190
  const farAmp = scene === 'mountain' ? 90 : 45

  return (
    <Box
      component="svg"
      viewBox="0 0 400 300"
      preserveAspectRatio={align === 'bottom' ? 'xMidYMax slice' : 'xMidYMid slice'}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      sx={{ display: 'block', width: '100%', height: '100%', ...sx }}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.skyTop} />
          <stop offset="1" stopColor={palette.skyBottom} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={FIRE.inner} stopOpacity={night ? 0.55 : 0.3} />
          <stop offset="1" stopColor={FIRE.outer} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      {stars.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#FFFFFF" opacity="0.8" />
      ))}
      <circle cx={sunX} cy={night ? 60 : 80} r={night ? 16 : 24} fill={palette.sun} opacity={night ? 1 : 0.95} />
      {night && <circle cx={sunX + 7} cy={55} r={15} fill={palette.skyTop} />}

      {scene !== 'sea' && <path d={ridge(rand, farBase, farAmp, 40)} fill={palette.far} />}
      {scene === 'valley' && (
        <>
          <path d="M0 300 L0 120 L60 150 L130 230 L150 300 Z" fill={palette.near} />
          <path d="M400 300 L400 110 L330 160 L262 232 L250 300 Z" fill={palette.near} />
        </>
      )}
      {(scene === 'forest' || scene === 'mountain') && <path d={ridge(rand, 225, 40, 50)} fill={palette.near} />}

      {water && <rect y={scene === 'sea' ? 196 : 214} width="400" height="100" fill={palette.water} />}
      {water &&
        [0, 1, 2, 3].map((line) => (
          <rect key={line} x={40 + line * 80} y={222 + line * 6} width={50} height="2" rx="1" fill="#FFFFFF" opacity="0.35" />
        ))}

      <path
        d={scene === 'sea' ? 'M0 252 Q200 236 400 256 L400 300 L0 300 Z' : 'M0 254 Q200 234 400 258 L400 300 L0 300 Z'}
        fill={scene === 'sea' ? SAND : palette.ground}
        opacity={scene === 'sea' && night ? 0.45 : 1}
      />
      {scene === 'valley' && (
        <path d="M188 232 Q214 252 192 270 Q172 288 206 300 L238 300 Q206 286 222 268 Q240 250 204 232 Z" fill={palette.water} />
      )}

      {trees.map((tree) => pine(tree.x, tree.y, tree.height, palette.tree))}
      <Subject type={subject} palette={palette} tent={tent} glowId={`${id}-glow`} night={night} />
    </Box>
  )
}

export default SceneArt
