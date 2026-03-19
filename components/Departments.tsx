import Image from 'next/image'
import { departments } from '@/lib/data'
import SectionHead from './SectionHead'
import styles from './Departments.module.css'

export default function Departments() {
  return (
    <section className={styles.sec}>
      <SectionHead
        tag="Départements & Formations"
        title="5 domaines d'excellence"
        desc="Chaque département regroupe ses formations, son équipe enseignante et ses laboratoires de recherche."
      />
      <div className={styles.grid}>
        {departments.map((d) => (
          <a key={d.id} className={styles.card} href={`/departements/${d.id}`}>
            <div className={styles.imgWrap}>
              <Image src={d.img} alt={d.name} fill style={{ objectFit: 'cover' }} />
              <div className={styles.imgOverlay} style={{ background: `linear-gradient(to top, ${d.color}DD 0%, transparent 60%)` }} />
            </div>
            <div className={styles.body}>
              <div className={styles.name}>{d.name}</div>
              <div className={styles.nameAr}>{d.nameAr}</div>
              <div className={styles.count}>{d.count} filières →</div>
            </div>
            <div className={styles.accentBar} style={{ background: d.color }} />
          </a>
        ))}
      </div>
    </section>
  )
}
