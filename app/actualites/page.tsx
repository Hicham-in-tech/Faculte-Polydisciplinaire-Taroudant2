import Image from 'next/image'
import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { actualites } from '@/lib/data'
import styles from './page.module.css'

const tagClass: Record<string, string> = { event: styles.te, inscr: styles.ti, avis: styles.ta }
const tagLabel: Record<string, string> = { event: 'Événement', inscr: 'Inscription', avis: 'Avis' }

export default function ActualitesPage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <div className={styles.hero}>
        <div className={styles.heroImg}>
          <Image src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400&auto=format&fit=crop&q=80" alt="Actualités" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOv} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><div className={styles.eyeBar} /><span>Actualités</span></div>
          <h1 className={styles.h1}>Actualités & Événements</h1>
          <p className={styles.heroP}>Toutes les dernières nouvelles de la Faculté Polydisciplinaire de Taroudant.</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.filters}>
          {['Tous', 'Actualités', 'Événements', 'Inscriptions', 'Annonces'].map(f => (
            <button key={f} className={`${styles.flt} ${f === 'Tous' ? styles.on : ''}`}>{f}</button>
          ))}
        </div>

        <div className={styles.grid}>
          {[...actualites, ...actualites].map((a, i) => (
            <a key={i} className={styles.card} href={`/actualites/${a.id}`}>
              <div className={styles.cardImg}>
                <Image src={a.img} alt={a.title} fill style={{ objectFit: 'cover' }} />
                <div className={styles.cardOv} />
              </div>
              <div className={styles.cardBody}>
                <span className={`${styles.tag} ${tagClass[a.catType]}`}>{tagLabel[a.catType]}</span>
                <div className={styles.cardTitle}>{a.title}</div>
                <div className={styles.cardExcerpt}>{a.excerpt}</div>
                <div className={styles.cardFooter}>
                  <span className={styles.cardDate}>{a.date}</span>
                  <span className={styles.cardMore}>Lire la suite →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
