'use client'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const links = ['La Faculté', 'Départements', 'Espace Étudiant', 'Recherche', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a className={styles.logo} href="/">
        <div className={styles.badge}>
          <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
            <path d="M16 3L4 8.5v7C4 22.8 9.3 28.8 16 30.5 22.7 28.8 28 22.8 28 15.5v-7L16 3z"
              fill="rgba(255,255,255,.15)" stroke="rgba(255,255,255,.9)" strokeWidth="1.5"/>
            <text x="16" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="900"
              fontFamily="Georgia,serif">FPT</text>
          </svg>
        </div>
        <div className={styles.sep} />
        <div>
          <div className={styles.name}>Faculté Polydisciplinaire</div>
          <div className={styles.sub}>Taroudant · Université Ibn Zohr</div>
        </div>
      </a>

      <div className={styles.menu}>
        {links.map(l => (
          <a key={l} className={styles.link} href="#">{l}</a>
        ))}
      </div>

      <button className={styles.cta} onClick={() => {}}>Admissions 2026</button>

      <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Menu">
        <span /><span /><span />
      </button>

      {open && (
        <div className={styles.mobile}>
          {links.map(l => (
            <a key={l} className={styles.mlink} href="#" onClick={() => setOpen(false)}>{l}</a>
          ))}
          <button className={styles.mcta}>Admissions 2026</button>
        </div>
      )}
    </nav>
  )
}
