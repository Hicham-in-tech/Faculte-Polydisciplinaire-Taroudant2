'use client'
import { useState } from 'react'
import Image from 'next/image'
import { formations } from '@/lib/data'
import SectionHead from './SectionHead'
import styles from './Formations.module.css'

const filters = ['Tous', 'Master', 'Licence', 'Licence Pro'] as const
type Filter = typeof filters[number]

const badgeClass: Record<string, string> = {
  master: styles.bm,
  licence: styles.bl,
  lp: styles.bp,
}
const filterMap: Record<Filter, string> = {
  'Tous': 'all',
  'Master': 'master',
  'Licence': 'licence',
  'Licence Pro': 'lp',
}

export default function Formations() {
  const [active, setActive] = useState<Filter>('Tous')

  const filtered = active === 'Tous'
    ? formations
    : formations.filter(f => f.type === filterMap[active])

  return (
    <section className={styles.sec}>
      <div className={styles.header}>
        <SectionHead tag="Nos Formations" title="Licences, Masters & Pros" />
        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f}
              className={`${styles.flt} ${active === f ? styles.on : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map(f => (
          <a key={f.id} className={styles.card} href={`/formations/${f.id}`}>
            <div className={styles.imgWrap}>
              <Image src={f.img} alt={f.name} fill style={{ objectFit: 'cover' }} />
              <div className={styles.overlay} />
              <span className={`${styles.badge} ${badgeClass[f.type]}`}>{f.badge}</span>
              <div className={styles.titleOv}>{f.name}</div>
            </div>
            <div className={styles.body}>
              <div className={styles.dept}>{f.dept}</div>
              <div className={styles.meta}>
                <span>📅 {f.dur}</span>
                <span>🎓 {f.mode}</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className={styles.more}>
        <button className={styles.morBtn}>Voir toutes les formations →</button>
      </div>
    </section>
  )
}
