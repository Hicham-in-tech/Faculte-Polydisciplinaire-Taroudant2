import Image from 'next/image'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.imgWrap}>
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&auto=format&fit=crop&q=80"
          alt="Campus FPT"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>
      <div className={styles.overlay} />
      <div className={styles.inner + ' animate-hero'}>
        <div className={styles.eyebrow}>
          <div className={styles.eyeBar} />
          <span className={styles.eyeTxt}>Faculté Polydisciplinaire de Taroudant</span>
        </div>
        <h1 className={styles.h1}>
          Former les<br />
          esprits<br />
          <span className={styles.accent}>de demain</span>
        </h1>
        <p className={styles.p}>
          Ouverte en 2010, la FPT offre 25+ formations en sciences, technologie,
          gestion et humanités — sous tutelle de l'Université Ibn Zohr, au cœur
          du grand Sud marocain.
        </p>
        <div className={styles.btns}>
          <button className={styles.primary}>Découvrir les formations</button>
          <button className={styles.ghost}>Espace Étudiant</button>
        </div>
      </div>
      <div className={styles.yearBlock}>
        <div className={styles.yearNum}>2010</div>
        <div className={styles.yearLbl}>Fondée en</div>
      </div>
    </section>
  )
}
