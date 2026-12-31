import type { CSSProperties } from 'react'

export type HeroId = 'sonic' | 'tails' | 'knuckles'

type Props = {
  hero: HeroId
  size?: number | string
  jumping?: boolean
}

/** Simple side-view runners drawn for this game. */
export function SonicHero({ hero, size = 120, jumping = false }: Props) {
  const style = { width: size } as CSSProperties
  return (
    <div className={`sonic-hero ${hero} ${jumping ? 'jumping' : ''}`} style={style} aria-hidden>
      {hero === 'sonic' && <SonicSvg />}
      {hero === 'tails' && <TailsSvg />}
      {hero === 'knuckles' && <KnucklesSvg />}
    </div>
  )
}

function SonicSvg() {
  return (
    <svg viewBox="0 0 170 130" className="sonic-svg">
      <ellipse cx="78" cy="122" rx="42" ry="6" fill="rgba(0,0,0,0.14)" />
      <path d="M28 58 L8 42 L34 50 L18 22 L48 46 L42 18 L62 48 Z" fill="#1d4ed8" />
      <ellipse cx="78" cy="78" rx="40" ry="28" fill="#2563eb" />
      <ellipse cx="86" cy="86" rx="22" ry="16" fill="#fde7c7" />
      <ellipse cx="112" cy="58" rx="26" ry="24" fill="#2563eb" />
      <ellipse cx="122" cy="66" rx="16" ry="12" fill="#fde7c7" />
      <ellipse cx="104" cy="52" rx="7" ry="9" fill="#fff" />
      <ellipse cx="122" cy="50" rx="7" ry="9" fill="#fff" />
      <ellipse cx="106" cy="54" rx="3.2" ry="4.5" fill="#14532d" />
      <ellipse cx="124" cy="52" rx="3.2" ry="4.5" fill="#14532d" />
      <ellipse cx="132" cy="66" rx="5" ry="3.5" fill="#1e3a8a" />
      <path d="M118 76 Q128 82 136 74" stroke="#1e3a8a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="58" cy="104" rx="14" ry="8" fill="#dc2626" />
      <ellipse cx="96" cy="106" rx="15" ry="8" fill="#dc2626" />
      <rect x="50" y="98" width="16" height="5" rx="2" fill="#fff" />
      <rect x="88" y="100" width="16" height="5" rx="2" fill="#fff" />
    </svg>
  )
}

function TailsSvg() {
  return (
    <svg viewBox="0 0 180 130" className="sonic-svg">
      <ellipse cx="86" cy="122" rx="42" ry="6" fill="rgba(0,0,0,0.14)" />
      <path d="M36 78 C8 70 6 48 28 52 C18 36 40 34 48 54 Z" fill="#f59e0b" />
      <path d="M40 92 C10 96 4 74 26 70 C14 58 38 52 50 72 Z" fill="#fbbf24" />
      <ellipse cx="88" cy="78" rx="38" ry="26" fill="#f59e0b" />
      <ellipse cx="94" cy="86" rx="20" ry="14" fill="#fff7ed" />
      <path d="M108 40 L100 18 L118 36 L128 16 L132 40 Z" fill="#f59e0b" />
      <ellipse cx="122" cy="56" rx="26" ry="22" fill="#f59e0b" />
      <ellipse cx="132" cy="64" rx="16" ry="11" fill="#fff7ed" />
      <ellipse cx="116" cy="52" rx="6" ry="8" fill="#fff" />
      <ellipse cx="132" cy="50" rx="6" ry="8" fill="#fff" />
      <ellipse cx="118" cy="54" rx="3" ry="4" fill="#1e3a8a" />
      <ellipse cx="134" cy="52" rx="3" ry="4" fill="#1e3a8a" />
      <ellipse cx="142" cy="64" rx="4.5" ry="3" fill="#7c2d12" />
      <path d="M128 74 Q136 80 144 72" stroke="#7c2d12" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="68" cy="104" rx="13" ry="8" fill="#dc2626" />
      <ellipse cx="104" cy="106" rx="14" ry="8" fill="#f8fafc" />
    </svg>
  )
}

function KnucklesSvg() {
  return (
    <svg viewBox="0 0 170 130" className="sonic-svg">
      <ellipse cx="80" cy="122" rx="44" ry="6" fill="rgba(0,0,0,0.14)" />
      <path d="M34 62 L16 48 L40 54 L28 28 L52 50 L58 24 L70 52 Z" fill="#b91c1c" />
      <ellipse cx="82" cy="78" rx="42" ry="30" fill="#dc2626" />
      <path d="M70 78 Q82 96 96 78 Q82 70 70 78" fill="#f8fafc" />
      <ellipse cx="116" cy="56" rx="26" ry="24" fill="#dc2626" />
      <ellipse cx="126" cy="64" rx="15" ry="11" fill="#fecaca" />
      <ellipse cx="108" cy="50" rx="6" ry="8" fill="#fff" />
      <ellipse cx="126" cy="48" rx="6" ry="8" fill="#7c3aed" />
      <ellipse cx="110" cy="52" rx="3" ry="4" fill="#1e1b4b" />
      <ellipse cx="128" cy="50" rx="3" ry="4" fill="#1e1b4b" />
      <ellipse cx="136" cy="64" rx="5" ry="3.5" fill="#7f1d1d" />
      <path d="M122 74 Q130 80 138 72" stroke="#7f1d1d" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="48" cy="92" rx="12" ry="10" fill="#f8fafc" />
      <ellipse cx="118" cy="96" rx="13" ry="11" fill="#f8fafc" />
      <ellipse cx="62" cy="108" rx="13" ry="7" fill="#dc2626" />
      <ellipse cx="100" cy="110" rx="14" ry="7" fill="#facc15" />
    </svg>
  )
}
