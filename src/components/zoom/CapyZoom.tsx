import { useEffect, useRef, useState } from 'react'
import type { SoundKind } from '../../hooks/useSounds'
import { ZoomCapy } from './ZoomCapy'
import './zoom.css'

type Props = {
  onBack: () => void
  playSound: (kind: SoundKind) => void
}

type Pickup = { x: number; y: number; taken: boolean }
type Log = { x: number }

const SPEED = 250
const GRAVITY = 2100
const JUMP = 780
const FINISH = 3400
const CARLOS_X = 150

const START_ORANGES: Pickup[] = [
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

type View = {
  x: number
  y: number
  jumping: boolean
  bump: boolean
  score: number
  done: boolean
  oranges: Pickup[]
}

function freshView(): View {
  return {
    x: 0,
    y: 0,
    jumping: false,
    bump: false,
    score: 0,
    done: false,
    oranges: START_ORANGES.map((orange) => ({ ...orange })),
  }
}

export function CapyZoom({ onBack, playSound }: Props) {
  const playRef = useRef(playSound)
  playRef.current = playSound
  const jumpQueued = useRef(false)
  const run = useRef({
    x: 0,
    y: 0,
    vy: 0,
    bumpUntil: 0,
    score: 0,
    done: false,
    oranges: START_ORANGES.map((orange) => ({ ...orange })),
  })
  const [view, setView] = useState<View>(freshView)
  const [round, setRound] = useState(0)

  useEffect(() => {
    run.current = {
      x: 0,
      y: 0,
      vy: 0,
      bumpUntil: 0,
      score: 0,
      done: false,
      oranges: START_ORANGES.map((orange) => ({ ...orange })),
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
        state.x += SPEED * dt
        if (jumpQueued.current && state.y <= 0.5) {
          state.vy = JUMP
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

        for (const orange of state.oranges) {
          if (orange.taken) continue
          if (Math.abs(orange.x - state.x) < 34 && Math.abs(orange.y - state.y) < 42) {
            orange.taken = true
            state.score += 1
            playRef.current('eat')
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
        oranges: state.oranges.map((orange) => ({ ...orange })),
      })
      frame = window.requestAnimationFrame(step)
    }
    frame = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frame)
  }, [round])

  const jump = () => {
    if (run.current.done) return
    jumpQueued.current = true
  }

  const camera = view.x
  const screenX = (worldX: number) => worldX - camera + CARLOS_X

  return (
    <div className={`zoom-shell ${view.done ? 'done' : ''}`}>
      <header className="zoom-top">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Back to games">
          ← Games
        </button>
        <h1 className="zoom-title">
          Capy Zoom
          <small>Run, jump, and collect oranges</small>
        </h1>
        <span className="zoom-chip">🍊 {view.score}</span>
      </header>

      <div
        className="zoom-stage"
        onPointerDown={jump}
        role="application"
        aria-label="Carlos is running. Tap to jump."
      >
        <div className="zoom-sky" />
        <div className="zoom-hill far" style={{ transform: `translateX(${-(camera * 0.25) % 640}px)` }} />
        <div className="zoom-hill near" style={{ transform: `translateX(${-(camera * 0.5) % 520}px)` }} />
        <div className="zoom-ground" />

        {view.oranges.map((orange, index) =>
          orange.taken ? null : (
            <span
              key={index}
              className="zoom-orange"
              style={{ left: screenX(orange.x), bottom: `calc(22% + 28px + ${orange.y}px)` }}
            >
              🍊
            </span>
          ),
        )}

        {START_LOGS.map((log) => (
          <span key={log.x} className="zoom-log" style={{ left: screenX(log.x), bottom: 'calc(22% + 6px)' }} />
        ))}

        <span className="zoom-flag" style={{ left: screenX(FINISH + 90), bottom: 'calc(22% + 10px)' }}>
          🏁
        </span>

        <div
          className={`zoom-runner ${view.bump ? 'bump' : ''}`}
          style={{ left: CARLOS_X, bottom: `calc(22% + 4px + ${view.y}px)` }}
        >
          <ZoomCapy size="clamp(92px, 16vh, 130px)" jumping={view.jumping} />
        </div>

        {!view.done && (
          <button
            type="button"
            className="zoom-jump"
            onPointerDown={(event) => {
              event.stopPropagation()
              jump()
            }}
          >
            Jump
          </button>
        )}

        {view.done && (
          <div className="zoom-finish">
            <p>You zoomed!</p>
            <strong>🍊 {view.score}</strong>
            <button
              type="button"
              className="zoom-again"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setRound((value) => value + 1)}
            >
              Run again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
