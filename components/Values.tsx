import Image from 'next/image'
import SectionHead from './SectionHead'
import styles from './Values.module.css'

const values = [
  {
    title: 'Excellence',
    desc: "Formations reconnues dispensées par des enseignants-chercheurs de haut niveau.",
    img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Recherche',
    desc: "Laboratoires actifs, publications internationales et formation doctorale intégrée.",
    img: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Ouverture',
    desc: "Partenariats académiques et industriels nationaux et internationaux.",
    img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Engagement',
    desc: "Responsabilité sociale et ancrage territorial dans le grand Sud marocain.",
    img: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?w=600&auto=format&fit=crop&q=80',
  },
]

export default function Values() {
  return (
    <section className={styles.sec}>
      <div className={styles.head}>
        <SectionHead tag="Nos Valeurs" title="Ce qui nous définit" dark />
      </div>
      <div className={styles.grid}>
        {values.map((v) => (
          <div key={v.title} className={styles.card}>
            <div className={styles.imgWrap}>
              <Image src={v.img} alt={v.title} fill style={{ objectFit: 'cover', filter: 'brightness(0.65)' }} />
            </div>
            <div className={styles.bar} />
            <div className={styles.title}>{v.title}</div>
            <div className={styles.desc}>{v.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
