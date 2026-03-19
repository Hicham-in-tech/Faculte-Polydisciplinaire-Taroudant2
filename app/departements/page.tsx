import Image from 'next/image'
import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { departments, formations } from '@/lib/data'
import styles from './page.module.css'

export default function DepartementsPage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <div className={styles.hero}>
        <div className={styles.heroImg}>
          <Image src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400&auto=format&fit=crop&q=80" alt="Départements" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOv} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><div className={styles.eyeBar} /><span>Départements & Formations</span></div>
          <h1 className={styles.h1}>Nos 5 départements</h1>
          <p className={styles.heroP}>Chaque département regroupe ses formations, son équipe enseignante et ses laboratoires de recherche.</p>
        </div>
      </div>

      <div className={styles.content}>
        {departments.map((dept) => {
          const deptFormations = formations.filter(f =>
            f.dept.toLowerCase().includes(dept.name.split(' ')[0].toLowerCase()) ||
            dept.name.toLowerCase().includes(f.dept.split(' ')[0].toLowerCase())
          )
          return (
            <section key={dept.id} className={styles.deptSection} id={dept.id}>
              <div className={styles.deptHeader} style={{ borderLeftColor: dept.color }}>
                <div className={styles.deptImgWrap}>
                  <Image src={dept.img} alt={dept.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.deptInfo}>
                  <div className={styles.deptBadge} style={{ background: dept.color }}>{dept.count} filières</div>
                  <h2 className={styles.deptName}>{dept.name}</h2>
                  <div className={styles.deptAr}>{dept.nameAr}</div>
                  <p className={styles.deptDesc}>Département regroupant {dept.count} filières de formation allant de la licence au master, avec des laboratoires de recherche actifs.</p>
                  <div className={styles.deptMeta}>
                    <span>✉ dept-{dept.id}@fpt.uiz.ac.ma</span>
                  </div>
                </div>
              </div>

              <div className={styles.tabs}>
                <div className={`${styles.tab} ${styles.tabActive}`}>Formations</div>
                <div className={styles.tab}>Équipe enseignante</div>
                <div className={styles.tab}>Recherche & Labos</div>
              </div>

              <div className={styles.formGrid}>
                {(deptFormations.length > 0 ? deptFormations : formations.slice(0, 2)).map(f => (
                  <a key={f.id} className={styles.formCard} href={`/formations/${f.id}`}>
                    <div className={styles.formImg}>
                      <Image src={f.img} alt={f.name} fill style={{ objectFit: 'cover' }} />
                      <div className={styles.formOv} />
                      <span className={`${styles.fbadge} ${f.type === 'master' ? styles.bm : f.type === 'licence' ? styles.bl : styles.bp}`}>{f.badge}</span>
                      <div className={styles.formTitleOv}>{f.name}</div>
                    </div>
                    <div className={styles.formBody}>
                      <div className={styles.formMeta}>
                        <span>📅 {f.dur}</span>
                        <span>🎓 {f.mode}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </div>
      <Footer />
    </>
  )
}
