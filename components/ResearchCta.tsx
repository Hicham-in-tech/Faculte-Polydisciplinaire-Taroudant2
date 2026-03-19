import Image from 'next/image'
import styles from './ResearchCta.module.css'

export default function ResearchCta() {
  return (
    <section className={styles.sec}>
      <div className={styles.imgWrap}>
        <Image
          src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200&auto=format&fit=crop&q=80"
          alt="Laboratoire de recherche"
          fill
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <div className={styles.bar} />
          <span>Recherche scientifique</span>
        </div>
        <h2 className={styles.h2}>Laboratoires & Publications</h2>
        <p className={styles.p}>
          Découvrez nos structures de recherche, publications, projets et
          opportunités de formation doctorale.
        </p>
        <div className={styles.btns}>
          <a className={styles.btnW} href="/recherche">Explorer la recherche →</a>
          <a className={styles.btnO} href="/recherche/portail">Portail demandes</a>
        </div>
      </div>
    </section>
  )
}
