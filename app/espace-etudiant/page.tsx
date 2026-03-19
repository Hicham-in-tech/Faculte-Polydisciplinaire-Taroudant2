import Image from 'next/image'
import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { avis, formations } from '@/lib/data'
import styles from './page.module.css'

export default function EspaceEtudiantPage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <div className={styles.hero}>
        <div className={styles.heroImg}>
          <Image src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400&auto=format&fit=crop&q=80" alt="Espace Étudiant" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOv} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><div className={styles.eyeBar} /><span>Espace Étudiant</span></div>
          <h1 className={styles.h1}>Vos ressources en un clic</h1>
          <p className={styles.heroP}>Avis, admissions, emplois du temps, examens et bien plus.</p>
        </div>
      </div>

      <div className={styles.content}>
        {/* External links */}
        <section className={styles.sec}>
          <h2 className={styles.sh2}>Plateformes étudiantes</h2>
          <div className={styles.extGrid}>
            {[
              { name: 'Espace Numérique (ENE)', url: 'http://ene.fpt.ac.ma', desc: 'Portail numérique officiel des étudiants', img: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&auto=format&fit=crop&q=80' },
              { name: 'Cours en ligne (Moodle)', url: 'http://ecours-fpt.uiz.ac.ma', desc: 'Accès aux cours, devoirs et ressources pédagogiques', img: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=400&auto=format&fit=crop&q=80' },
              { name: 'AMO — Assurance Maladie', url: 'https://amoe.uiz.ac.ma', desc: "Gestion de l'assurance maladie obligatoire étudiants", img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&auto=format&fit=crop&q=80' },
            ].map(e => (
              <a key={e.name} className={styles.extCard} href={e.url} target="_blank" rel="noopener noreferrer">
                <div className={styles.extImg}><Image src={e.img} alt={e.name} fill style={{ objectFit: 'cover' }} /><div className={styles.extOv} /></div>
                <div className={styles.extBody}>
                  <div className={styles.extName}>{e.name}</div>
                  <div className={styles.extDesc}>{e.desc}</div>
                  <div className={styles.extUrl}>{e.url} ↗</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Avis */}
        <section className={styles.sec}>
          <div className={styles.secHeader}>
            <h2 className={styles.sh2}>Avis aux étudiants</h2>
            <div className={styles.fltRow}>
              {['Toutes', 'GI', 'E-BMD', 'BBE', 'Général'].map(f => (
                <button key={f} className={styles.flt}>{f}</button>
              ))}
            </div>
          </div>
          <div className={styles.avisList}>
            {avis.map(a => (
              <a key={a.id} className={styles.avisItem} href="#">
                <div className={styles.avisBar} style={{ background: a.color }} />
                <div className={styles.avisTxt}>{a.title}</div>
                <span className={styles.avisFil}>{a.filiere}</span>
                <span className={styles.avisDate}>{a.date}</span>
                <span className={styles.avisArrow}>›</span>
              </a>
            ))}
          </div>
        </section>

        {/* Quick resources */}
        <section className={styles.sec}>
          <h2 className={styles.sh2}>Ressources pédagogiques</h2>
          <div className={styles.resGrid}>
            {[
              { title: 'Emplois du temps', sub: 'Filtrables par filière, semestre & groupe', img: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600&auto=format&fit=crop&q=80', color: '#1A4F8A' },
              { title: 'Calendrier des examens', sub: 'Session normale & rattrapage', img: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&auto=format&fit=crop&q=80', color: '#0F6E56' },
              { title: 'Règlement des examens', sub: 'Procédures et règles officielles', img: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=600&auto=format&fit=crop&q=80', color: '#E8500A' },
              { title: 'Listes des groupes', sub: 'Groupes par filière et semestre', img: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&auto=format&fit=crop&q=80', color: '#7C3AED' },
            ].map(r => (
              <a key={r.title} className={styles.resCard} href="#">
                <div className={styles.resImg}><Image src={r.img} alt={r.title} fill style={{ objectFit: 'cover' }} /><div className={styles.resOv} style={{ background: `linear-gradient(to top, ${r.color}CC 0%, transparent 60%)` }} /></div>
                <div className={styles.resBody}>
                  <div className={styles.resTitle}>{r.title}</div>
                  <div className={styles.resSub}>{r.sub}</div>
                  <div className={styles.resDl}>Télécharger →</div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
