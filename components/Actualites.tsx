import Image from 'next/image'
import { actualites } from '@/lib/data'
import SectionHead from './SectionHead'
import styles from './Actualites.module.css'

const tagClass: Record<string, string> = {
  event: styles.te,
  inscr: styles.ti,
  avis: styles.ta,
}
const tagLabel: Record<string, string> = {
  event: 'Événement',
  inscr: 'Inscription',
  avis: 'Avis',
}

export default function Actualites() {
  const [main, ...rest] = actualites

  return (
    <section className={styles.sec}>
      <SectionHead tag="Actualités" title="Dernières nouvelles" />
      <div className={styles.grid}>
        <a className={styles.main} href={`/actualites/${main.id}`}>
          <div className={styles.mainImg}>
            <Image src={main.img} alt={main.title} fill style={{ objectFit: 'cover' }} />
            <div className={styles.mainOv} />
          </div>
          <div className={styles.mainBody}>
            <span className={`${styles.tag} ${tagClass[main.catType]}`}>{tagLabel[main.catType]}</span>
            <div className={styles.mainTitle}>{main.title}</div>
            <div className={styles.mainExcerpt}>{main.excerpt}</div>
            <div className={styles.mainDate}>{main.date}</div>
          </div>
        </a>
        <div className={styles.side}>
          {rest.map(a => (
            <a key={a.id} className={styles.item} href={`/actualites/${a.id}`}>
              <div className={styles.itemImg}>
                <Image src={a.img} alt={a.title} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.itemBody}>
                <span className={`${styles.tag} ${tagClass[a.catType]}`}>{tagLabel[a.catType]}</span>
                <div className={styles.itemTitle}>{a.title}</div>
                <div className={styles.itemDate}>{a.date}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className={styles.more}>
        <a className={styles.moreLink} href="/actualites">Toutes les actualités →</a>
      </div>
    </section>
  )
}
