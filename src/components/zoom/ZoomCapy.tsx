import type { CSSProperties } from 'react'

type Props = {
  size?: number | string
  jumping?: boolean
}

/** Side-view Carlos, running. Original capybara, not a hedgehog. */
export function ZoomCapy({ size = 120, jumping = false }: Props) {
  const style = { width: size } as CSSProperties
  return (
    <div className={`zoom-capy ${jumping ? 'jumping' : ''}`} style={style} aria-hidden>
      <svg viewBox="0 0 160 120" className="zoom-svg">
        <ellipse cx="78" cy="112" rx="40" ry="6" fill="rgba(0,0,0,0.14)" />
        <ellipse cx="46" cy="96" rx="11" ry="10" fill="#8f6540" />
        <ellipse cx="108" cy="98" rx="12" ry="10" fill="#8f6540" />
        <ellipse cx="78" cy="74" rx="48" ry="28" fill="#b88960" />
        <ellipse cx="70" cy="80" rx="28" ry="16" fill="#c99a70" />
        <path d="M40 66 Q78 54 118 68 L112 86 H46 Z" fill="#38bdf8" />
        <ellipse cx="118" cy="52" rx="28" ry="24" fill="#b88960" />
        <ellipse cx="128" cy="60" rx="16" ry="10" fill="#c99a70" />
        <ellipse cx="108" cy="34" rx="8" ry="9" fill="#8f6540" />
        <ellipse cx="132" cy="32" rx="8" ry="9" fill="#8f6540" />
        <ellipse cx="108" cy="34" rx="4" ry="4.5" fill="#d4a882" />
        <ellipse cx="132" cy="32" rx="4" ry="4.5" fill="#d4a882" />
        <ellipse cx="112" cy="50" rx="4" ry="5" fill="#2a1c12" />
        <ellipse cx="128" cy="48" rx="4" ry="5" fill="#2a1c12" />
        <circle cx="111" cy="48" r="1.3" fill="#fff" />
        <circle cx="127" cy="46" r="1.3" fill="#fff" />
        <ellipse cx="136" cy="60" rx="7" ry="5" fill="#c99a70" />
        <ellipse cx="134" cy="59" rx="1.6" ry="1.2" fill="#2a1c12" />
        <ellipse cx="140" cy="59" rx="1.6" ry="1.2" fill="#2a1c12" />
        <path d="M128 68 Q136 74 144 67" stroke="#6b4428" strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse cx="52" cy="100" rx="8" ry="6" fill="#f97316" />
        <ellipse cx="112" cy="102" rx="8" ry="6" fill="#f97316" />
      </svg>
    </div>
  )
}
