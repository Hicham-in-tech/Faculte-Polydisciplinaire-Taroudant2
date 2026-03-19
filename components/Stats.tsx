'use client'
import { useEffect, useRef, useState } from 'react'
import { stats } from '@/lib/data'
import styles from './Stats.module.css'

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const dur = 1800
        let start: number | null = null
        const step = (ts: number) => {
          if (!start) start = ts
          const p = Math.min((ts - start) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setVal(Math.floor(eased * target))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        obs.disconnect()
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

export default function Stats() {
  return (
    <div className={styles.band}>
      {stats.map((s, i) => (
        <div key={i} className={styles.item}>
          <div className={styles.num}>
            <Counter target={s.num} suffix={s.suffix} />
          </div>
          <div className={styles.lbl}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
