import Image from 'next/image'
import SectionHead from './SectionHead'
import styles from './About.module.css'

const values = [
  { num: '01', title: 'Excellence académique', desc: "Formations accréditées dispensées par des enseignants-chercheurs de haut niveau national et international." },
  { num: '02', title: 'Recherche scientifique', desc: "Laboratoires actifs, publications internationales et formation doctorale intégrée aux besoins du territoire." },
  { num: '03', title: 'Ouverture & coopération', desc: "Partenariats académiques et industriels nationaux et internationaux en expansion constante." },
]

export default function About() {
  return (
    <section className={styles.sec}>
      <div className={styles.grid}>
        <div className={styles.imgWrap}>
          <Image
            src="https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80"
            alt="Campus universitaire"
            fill
            style={{ objectFit: 'cover', borderRadius: '4px' }}
          />
          <div className={styles.badge}>
            <div className={styles.badgeNum}>16</div>
            <div className={styles.badgeLbl}>Ans d'excellence</div>
          </div>
        </div>
        <div className={styles.content}>
          <SectionHead tag="À propos" title="Présentation de la Faculté Polydisciplinaire" desc="Un établissement public d'enseignement supérieur et de recherche scientifique, reconnu pour l'excellence de ses formations dans des domaines variés." />
          <div className={styles.vals}>
            {values.map(v => (
              <div key={v.num} className={styles.val}>
                <div className={styles.valNum}>{v.num}</div>
                <div className={styles.valBar} />
                <div>
                  <div className={styles.valTitle}>{v.title}</div>
                  <div className={styles.valDesc}>{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
