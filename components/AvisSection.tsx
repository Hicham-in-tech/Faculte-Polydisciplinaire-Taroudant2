'use client'
import { useState } from 'react'
import Image from 'next/image'
import { avis } from '@/lib/data'
import SectionHead from './SectionHead'
import styles from './AvisSection.module.css'

export default function AvisSection() {
  const [filter, setFilter] = useState('Toutes')
  const filieres = ['Toutes', 'GI', 'E-BMD', 'BBE', 'Tous']

  return (
    <section className={styles.sec}>
      <div className={styles.header}>
        <SectionHead tag="Espace Étudiant" title="Avis & Ressources" />
        <a className={styles.allLink} href="/espace-etudiant">Tous les avis →</a>
      </div>

      <div className={styles.fltRow}>
        {filieres.map(f => (
          <button
            key={f}
            className={`${styles.flt} ${filter === f ? styles.on : ''}`}
            onClick={() => setFilter(f)}
          >{f}</button>
        ))}
      </div>

      <div className={styles.list}>
        {avis
          .filter(a => filter === 'Toutes' || a.filiere === filter)
          .map(a => (
            <a key={a.id} className={styles.item} href="#">
              <div className={styles.bar} style={{ background: a.color }} />
              <div className={styles.txt}>{a.title}</div>
              <span className={styles.fil}>{a.filiere}</span>
              <span className={styles.date}>{a.date}</span>
            </a>
          ))}
      </div>

      <div className={styles.quickGrid}>
        <a className={styles.quick} href="/emplois-du-temps">
          <div className={styles.quickImg}>
            <Image src="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=200&auto=format&fit=crop&q=80" alt="EDT" fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <div className={styles.quickName}>Emplois du temps</div>
            <div className={styles.quickSub}>Filtrables par filière & groupe</div>
          </div>
        </a>
        <a className={styles.quick} href="/examens">
          <div className={styles.quickImg}>
            <Image src="https://images.unsplash.com/photo-1543286386-713bdd548da4?w=200&auto=format&fit=crop&q=80" alt="Examens" fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <div className={styles.quickName}>Calendrier examens</div>
            <div className={styles.quickSub}>Session normale & rattrapage</div>
          </div>
        </a>
        <a className={styles.quick} href="/groupes">
          <div className={styles.quickImg}>
            <Image src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=200&auto=format&fit=crop&q=80" alt="Groupes" fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <div className={styles.quickName}>Listes des groupes</div>
            <div className={styles.quickSub}>Par filière et semestre</div>
          </div>
        </a>
        <a className={styles.quick} href="/clubs">
          <div className={styles.quickImg}>
            <Image src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=200&auto=format&fit=crop&q=80" alt="Clubs" fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <div className={styles.quickName}>Clubs & Associations</div>
            <div className={styles.quickSub}>Vie étudiante à la FPT</div>
          </div>
        </a>
      </div>
    </section>
  )
}
