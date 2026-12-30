import { useEffect } from 'react'
import { addStudySeconds } from '../lib/progress'
import { updateData } from '../lib/store'

const IDLE_MS = 120_000
const FLUSH_SECONDS = 30

/** 学習画面を開いている時間を記録する。画面を隠したときと、2分間操作がないときは数えない。 */
export function useStudyTimer() {
  useEffect(() => {
    let last = Date.now()
    let touched = last
    let pending = 0

    const flush = () => {
      const seconds = Math.round(pending)
      pending = 0
      if (seconds > 0) updateData((d, t) => addStudySeconds(d, seconds, t))
    }
    const tick = () => {
      const now = Date.now()
      // 端末のスリープ明けに、眠っていた時間をまとめて足さない
      if (!document.hidden && now - touched < IDLE_MS) pending += Math.min(10, (now - last) / 1000)
      last = now
      if (pending >= FLUSH_SECONDS) flush()
    }
    const touch = () => {
      touched = Date.now()
    }
    const onVisibility = () => {
      if (document.hidden) {
        const now = Date.now()
        if (now - touched < IDLE_MS) pending += Math.min(10, (now - last) / 1000)
        flush()
      } else touch()
      last = Date.now()
    }

    const timer = window.setInterval(tick, 5000)
    const events = ['pointerdown', 'keydown', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }))
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      tick()
      flush()
      window.clearInterval(timer)
      events.forEach((e) => window.removeEventListener(e, touch))
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
}
