"use client"

import { useEffect, useRef, useState } from "react"
import { Sun } from "lucide-react"

const LEVELS = 12

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function applyLevel(index: number) {
  const html = document.documentElement
  if (index <= 5) {
    html.classList.remove("dark")
    const s = index / 5
    html.style.setProperty("--bg", `rgb(${Math.round(lerp(252,224,s))},${Math.round(lerp(248,221,s))},${Math.round(lerp(242,213,s))})`)
    html.style.setProperty("--fg-high", `rgb(${Math.round(lerp(26,17,s))},${Math.round(lerp(26,17,s))},${Math.round(lerp(26,17,s))})`)
    html.style.setProperty("--fg-mid", `rgb(${Math.round(lerp(74,55,s))},${Math.round(lerp(74,55,s))},${Math.round(lerp(74,55,s))})`)
    html.style.setProperty("--fg-low", `rgb(${Math.round(lerp(122,100,s))},${Math.round(lerp(122,100,s))},${Math.round(lerp(122,100,s))})`)
    html.style.setProperty("--fg-ghost", `rgb(${Math.round(lerp(176,150,s))},${Math.round(lerp(176,150,s))},${Math.round(lerp(176,150,s))})`)
    html.style.setProperty("--surface-1", `rgb(${Math.round(lerp(242,215,s))},${Math.round(lerp(239,212,s))},${Math.round(lerp(232,204,s))})`)
    html.style.setProperty("--surface-2", `rgb(${Math.round(lerp(232,204,s))},${Math.round(lerp(228,200,s))},${Math.round(lerp(220,192,s))})`)
    html.style.setProperty("--border-color", `rgb(${Math.round(lerp(212,185,s))},${Math.round(lerp(208,181,s))},${Math.round(lerp(200,173,s))})`)
  } else {
    html.classList.add("dark")
    const s = (index - 6) / 5
    html.style.setProperty("--bg", `rgb(${Math.round(lerp(42,20,s))},${Math.round(lerp(39,20,s))},${Math.round(lerp(36,18,s))})`)
    html.style.setProperty("--fg-high", `rgb(${Math.round(lerp(237,245,s))},${Math.round(lerp(234,242,s))},${Math.round(lerp(226,234,s))})`)
    html.style.setProperty("--fg-mid", `rgb(${Math.round(lerp(184,160,s))},${Math.round(lerp(180,156,s))},${Math.round(lerp(172,148,s))})`)
    html.style.setProperty("--fg-low", `rgb(${Math.round(lerp(124,100,s))},${Math.round(lerp(120,96,s))},${Math.round(lerp(112,88,s))})`)
    html.style.setProperty("--fg-ghost", `rgb(${Math.round(lerp(74,58,s))},${Math.round(lerp(72,56,s))},${Math.round(lerp(68,52,s))})`)
    html.style.setProperty("--surface-1", `rgb(${Math.round(lerp(52,28,s))},${Math.round(lerp(48,26,s))},${Math.round(lerp(44,24,s))})`)
    html.style.setProperty("--surface-2", `rgb(${Math.round(lerp(62,36,s))},${Math.round(lerp(58,33,s))},${Math.round(lerp(54,30,s))})`)
    html.style.setProperty("--border-color", `rgb(${Math.round(lerp(72,46,s))},${Math.round(lerp(68,43,s))},${Math.round(lerp(64,40,s))})`)
  }
}

export default function ThemeToggle() {
  const [level, setLevel] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    applyLevel(level)
  }, [level])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const relY = Math.min(rect.height, Math.max(0, e.clientY - rect.top))
    const pct = relY / rect.height
    setLevel(Math.round(pct * (LEVELS - 1)))
  }

  function handleMouseEnter() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setExpanded(true)
  }

  function handleMouseLeave() {
    // Delay closing so the user can re-enter without flash
    closeTimerRef.current = setTimeout(() => setExpanded(false), 600)
  }

  function dotOpacity(i: number) {
    if (i === level) return 1
    return Math.max(0.15, 1 - Math.abs(i - level) * 0.1)
  }

  const isBright = level <= 4

  return (
    <div
      className="fixed bottom-8 right-6 z-50 flex flex-col items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glass pill - adapts to theme */}
      <div
        className="flex flex-col items-center rounded-full relative"
        style={{
          /* Glass effect - inverts based on theme */
          background: isBright ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          border: isBright ? "1px solid rgba(0, 0, 0, 0.10)" : "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: isBright 
            ? "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.50)"
            : "0 8px 32px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.10)",
          width: 44,
          height: expanded ? `${LEVELS * 22 + 20}px` : "52px",
          transition: `height ${expanded ? "0.35s" : "0.7s"} cubic-bezier(0.4, 0, 0.2, 1), background 0.3s ease, border 0.3s ease, box-shadow 0.3s ease`,
          overflow: "hidden",
          justifyContent: "center",
        }}
      >
        {/* Subtle inner gradient highlight */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: isBright
              ? "linear-gradient(180deg, rgba(255,255,255,0.40) 0%, rgba(255,255,255,0.10) 60%, rgba(0,0,0,0.05) 100%)"
              : "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.01) 60%, rgba(0,0,0,0.12) 100%)",
            transition: "background 0.3s ease",
          }}
        />

        {/* Dot track — sun icon floats at the active level */}
        <div
          ref={trackRef}
          onMouseMove={handleMouseMove}
          className="relative z-10"
          style={{
            width: 44,
            height: expanded ? `${LEVELS * 22 + 8}px` : "52px",
            opacity: expanded ? 1 : 0,
            transition: `opacity ${expanded ? "0.25s 0.1s" : "0.2s"} ease, height ${expanded ? "0.35s" : "0.7s"} cubic-bezier(0.4, 0, 0.2, 1)`,
            pointerEvents: expanded ? "auto" : "none",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          {/* Static dots */}
          <div className="flex flex-col items-center justify-between absolute inset-x-0"
            style={{ top: 12, bottom: 8, gap: 0 }}
          >
            {Array.from({ length: LEVELS }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-center"
                style={{ width: 44, height: 22 }}
              >
                <span
                  style={{
                    display: "block",
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: isBright
                      ? `rgba(40,38,35,${dotOpacity(i)})`
                      : `rgba(250,248,242,${dotOpacity(i)})`,
                    transition: "background 0.3s ease",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Sun icon — slides to active level position, clamped within bounds */}
          <div
            className="absolute flex items-center justify-center"
            style={{
              left: 0,
              right: 0,
              width: 44,
              height: 22,
              top: Math.max(12, Math.min(12 + (LEVELS - 1) * 22, 12 + level * 22)) - 1,
              transition: "top 0.15s ease",
              zIndex: 2,
            }}
          >
            <Sun
              style={{
                width: 15,
                height: 15,
                color: isBright ? "rgba(40,38,35,0.9)" : "rgba(250,248,242,0.9)",
                transition: "color 0.3s ease",
              }}
            />
          </div>
        </div>

        {/* Collapsed state: sun icon always visible at bottom */}
        <div
          className="flex items-center justify-center relative z-10"
          style={{
            width: 44,
            height: 52,
            position: "absolute",
            bottom: 0,
            opacity: expanded ? 0 : 1,
            transition: `opacity ${expanded ? "0.15s" : "0.3s 0.4s"} ease`,
            pointerEvents: "none",
          }}
        >
          <Sun
            style={{
              width: 15,
              height: 15,
              color: isBright ? "rgba(40,38,35,0.85)" : "rgba(250,248,242,0.85)",
              transition: "color 0.3s ease",
            }}
          />
        </div>
      </div>
    </div>
  )
}
