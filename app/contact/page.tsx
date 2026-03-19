import Image from 'next/image'
import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import styles from './page.module.css'

export default function ContactPage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <div className={styles.hero}>
        <div className={styles.heroImg}>
          <Image src="https://images.unsplash.com/photo-1562774053-701939374585?w=1400&auto=format&fit=crop&q=80" alt="Contact" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOv} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><div className={styles.eyeBar} /><span>Contact</span></div>
          <h1 className={styles.h1}>Contactez-nous</h1>
          <p className={styles.heroP}>Nous sommes à votre disposition pour toute question.</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.grid}>
          <div>
            <h2 className={styles.sh2}>Formulaire de contact</h2>
            <form className={styles.form}>
              <div className={styles.fRow}>
                <div className={styles.fGroup}>
                  <label className={styles.label}>Nom complet *</label>
                  <input className={styles.input} type="text" placeholder="Votre nom complet" />
                </div>
                <div className={styles.fGroup}>
                  <label className={styles.label}>Email *</label>
                  <input className={styles.input} type="email" placeholder="votre@email.com" />
                </div>
              </div>
              <div className={styles.fGroup}>
                <label className={styles.label}>Objet</label>
                <select className={styles.select}>
                  <option>Question générale</option>
                  <option>Inscription & admissions</option>
                  <option>Information sur une filière</option>
                  <option>Recherche scientifique</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className={styles.fGroup}>
                <label className={styles.label}>Message *</label>
                <textarea className={styles.textarea} rows={5} placeholder="Votre message..."></textarea>
              </div>
              <button type="submit" className={styles.submit}>Envoyer le message →</button>
            </form>
          </div>

          <div className={styles.info}>
            <h2 className={styles.sh2}>Informations</h2>
            <div className={styles.infoCards}>
              {[
                { icon: '📍', title: 'Adresse', lines: ['BP 271, Taroudant 83000', 'Maroc'] },
                { icon: '📞', title: 'Téléphone', lines: ['+212 (0)5 28 85 20 00'] },
                { icon: '✉', title: 'Email', lines: ['contact@fpt.uiz.ac.ma'] },
                { icon: '⏰', title: 'Horaires', lines: ['Lundi – Vendredi', '8h30 – 16h30'] },
              ].map(c => (
                <div key={c.title} className={styles.infoCard}>
                  <div className={styles.infoIcon}>{c.icon}</div>
                  <div>
                    <div className={styles.infoTitle}>{c.title}</div>
                    {c.lines.map((l, i) => <div key={i} className={styles.infoLine}>{l}</div>)}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.mapWrap}>
              <Image src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&auto=format&fit=crop&q=80" alt="Carte Taroudant" fill style={{ objectFit: 'cover' }} />
              <div className={styles.mapOverlay}>
                <a className={styles.mapLink} href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Voir sur Google Maps ↗</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
