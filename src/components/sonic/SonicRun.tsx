import { useEffect, useRef, useState } from 'react'
import type { SoundKind } from '../../hooks/useSounds'
import { SonicHero, type HeroId } from './SonicHero'
import './sonic.css'

type Props = {
  onBack: () => void
  playSound: (kind: SoundKind) => void
}

type Pickup = { x: number; y: number; taken: boolean }
type Log = { x: number }

const HEROES: { id: HeroId; name: string; blurb: string }[] = [
  { id: 'sonic', name: 'Sonic', blurb: 'Fast and blue' },
  { id: 'tails', name: 'Tails', blurb: 'Two tails, big jumps' },
  { id: 'knuckles', name: 'Knuckles', blurb: 'Strong and red' },
]

const GRAVITY = 2100
const FINISH = 3400
const HERO_X = 150

const START_RINGS: Pickup[] = [
  { x: 420, y: 36, taken: false },
  { x: 680, y: 118, taken: false },
  { x: 980, y: 36, taken: false },
  { x: 1280, y: 118, taken: false },
  { x: 1620, y: 36, taken: false },
  { x: 1960, y: 118, taken: false },
  { x: 2320, y: 36, taken: false },
  { x: 2680, y: 118, taken: false },
  { x: 3040, y: 36, taken: false },
]

const START_LOGS: Log[] = [{ x: 820 }, { x: 1460 }, { x: 2140 }, { x: 2860 }]

const MOVE: Record<HeroId, { speed: number; jump: number }> = {
  sonic: { speed: 280, jump: 780 },
  tails: { speed: 240, jump: 880 },
  knuckles: { speed: 230, jump: 740 },
}

type View = {
  x: number
  y: number
  jumping: boolean
  bump: boolean
  score: number
  done: boolean
  rings: Pickup[]
}

function freshView(): View {
  return {
    x: 0,
    y: 0,
    jumping: false,
    bump: false,
    score: 0,
    done: false,
    rings: START_RINGS.map((ring) => ({ ...ring })),
  }
}

export function SonicRun({ onBack, playSound }: Props) {
  const [hero, setHero] = useState<HeroId | null>(null)

  if (!hero) {
    return (
      <div className="sonic-shell">
        <header className="sonic-top">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back to games">
            ← Games
          </button>
          <h1 className="sonic-title">
            Sonic
            <small>Pick who runs</small>
          </h1>
          <span className="sonic-chip">★</span>
        </header>
        <div className="sonic-pick">
          {HEROES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sonic-card ${item.id}`}
              onClick={() => {
                playSound('happy')
                setHero(item.id)
              }}
            >
              <SonicHero hero={item.id} size={120} />
              <strong>{item.name}</strong>
              <span>{item.blurb}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return <SonicRace hero={hero} onBack={onBack} onPickAgain={() => setHero(null)} playSound={playSound} />
}

function SonicRace({
  hero,
  onBack,
  onPickAgain,
  playSound,
}: {
  hero: HeroId
  onBack: () => void
  onPickAgain: () => void
  playSound: (kind: SoundKind) => void
}) {
  const playRef = useRef(playSound)
  playRef.current = playSound
  const jumpQueued = useRef(false)
  const move = MOVE[hero]
  const run = useRef({
    x: 0,
    y: 0,
    vy: 0,
    bumpUntil: 0,
    score: 0,
    done: false,
    rings: START_RINGS.map((ring) => ({ ...ring })),
  })
  const [view, setView] = useState<View>(freshView)
  const [round, setRound] = useState(0)
  const heroName = HEROES.find((item) => item.id === hero)?.name ?? 'Sonic'

  useEffect(() => {
    run.current = {
      x: 0,
      y: 0,
      vy: 0,
      bumpUntil: 0,
      score: 0,
      done: false,
      rings: START_RINGS.map((ring) => ({ ...ring })),
    }
    jumpQueued.current = false
    setView(freshView())

    let frame = 0
    let last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      const state = run.current
      if (!state.done) {
        state.x += move.speed * dt
        if (jumpQueued.current && state.y <= 0.5) {
          state.vy = move.jump
          state.y = 1
          playRef.current('whoosh')
        }
        jumpQueued.current = false
        if (state.y > 0 || state.vy > 0) {
          state.vy -= GRAVITY * dt
          state.y += state.vy * dt
          if (state.y <= 0) {
            state.y = 0
            state.vy = 0
          }
        }

        for (const ring of state.rings) {
          if (ring.taken) continue
          if (Math.abs(ring.x - state.x) < 34 && Math.abs(ring.y - state.y) < 42) {
            ring.taken = true
            state.score += 1
            playRef.current('happy')
          }
        }

        for (const log of START_LOGS) {
          if (Math.abs(log.x - state.x) < 28 && state.y < 34 && now > state.bumpUntil) {
            state.bumpUntil = now + 450
            state.vy = 280
            state.y = 2
            playRef.current('hit')
          }
        }

        if (state.x >= FINISH) {
          state.x = FINISH
          state.done = true
          playRef.current('celebrate')
        }
      }

      setView({
        x: state.x,
        y: state.y,
        jumping: state.y > 2,
        bump: now < state.bumpUntil,
        score: state.score,
        done: state.done,
        rings: state.rings.map((ring) => ({ ...ring })),
      })
      frame = window.requestAnimationFrame(step)
    }
    frame = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frame)
  }, [round, move.jump, move.speed])

  const jump = () => {
    if (run.current.done) return
    jumpQueued.current = true
  }

  const camera = view.x
  const screenX = (worldX: number) => worldX - camera + HERO_X

  return (
    <div className={`sonic-shell ${view.done ? 'done' : ''}`}>
      <header className="sonic-top">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Back to games">
          ← Games
        </button>
        <h1 className="sonic-title">
          {heroName}
          <small>Run, jump, and collect rings</small>
        </h1>
        <span className="sonic-chip">💍 {view.score}</span>
      </header>

      <div className="sonic-stage" onPointerDown={jump} role="application" aria-label={`${heroName} is running. Tap to jump.`}>
        <div className="sonic-hill far" style={{ transform: `translateX(${-(camera * 0.25) % 640}px)` }} />
        <div className="sonic-hill near" style={{ transform: `translateX(${-(camera * 0.5) % 520}px)` }} />
        <div className="sonic-ground" />

        {view.rings.map((ring, index) =>
          ring.taken ? null : (
            <span
              key={index}
              className="sonic-ring"
              style={{ left: screenX(ring.x), bottom: `calc(22% + 28px + ${ring.y}px)` }}
            />
          ),
        )}

        {START_LOGS.map((log) => (
          <span key={log.x} className="sonic-log" style={{ left: screenX(log.x), bottom: 'calc(22% + 6px)' }} />
        ))}

        <span className="sonic-flag" style={{ left: screenX(FINISH + 90), bottom: 'calc(22% + 10px)' }}>
          🏁
        </span>

        <div className={`sonic-runner ${view.bump ? 'bump' : ''}`} style={{ left: HERO_X, bottom: `calc(22% + 4px + ${view.y}px)` }}>
          <SonicHero hero={hero} size="clamp(100px, 18vh, 140px)" jumping={view.jumping} />
        </div>

        {!view.done && (
          <button
            type="button"
            className="sonic-jump"
            onPointerDown={(event) => {
              event.stopPropagation()
              jump()
            }}
          >
            Jump
          </button>
        )}

        {view.done && (
          <div className="sonic-finish">
            <p>Nice run, {heroName}!</p>
            <strong>💍 {view.score}</strong>
            <button
              type="button"
              className="sonic-again"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setRound((value) => value + 1)}
            >
              Run again
            </button>
            <button
              type="button"
              className="sonic-switch"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onPickAgain}
            >
              Pick someone else
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
