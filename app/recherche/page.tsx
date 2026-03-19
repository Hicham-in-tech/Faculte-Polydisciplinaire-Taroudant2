import Image from 'next/image'
import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { labos, enseignants } from '@/lib/data'
import styles from './page.module.css'

const rechercheLinks = [
  { num: 'P-16', title: 'Commission de la recherche', href: '#commission' },
  { num: 'P-17', title: 'Laboratoires & Structures', href: '#labos' },
  { num: 'P-18', title: 'Publications & Communications', href: '#publications' },
  { num: 'P-19', title: 'Brevets & Projets', href: '#projets' },
  { num: 'P-20', title: 'Manifestations scientifiques', href: '#manifestations' },
  { num: 'P-21', title: 'Mobilité & Coopérations', href: '#mobilite' },
  { num: 'P-22', title: 'Formation doctorale', href: '#doctorat' },
  { num: 'P-23', title: 'Stages & PFE', href: '#stages' },
  { num: 'P-24', title: 'Portail demandes', href: '#portail' },
]

export default function RecherchePage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <div className={styles.hero}>
        <div className={styles.heroImg}>
          <Image src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1400&auto=format&fit=crop&q=80" alt="Recherche" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOv} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><div className={styles.eyeBar} /><span>Recherche scientifique</span></div>
          <h1 className={styles.h1}>Recherche & Innovation</h1>
          <p className={styles.heroP}>Laboratoires, publications, coopérations et formations doctorales à la FPT.</p>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Sidebar nav */}
        <aside className={styles.sidebar}>
          <div className={styles.sideTitle}>Sections</div>
          {rechercheLinks.map(l => (
            <a key={l.num} className={styles.sideLink} href={l.href}>
              <span className={styles.sideNum}>{l.num}</span>
              {l.title}
            </a>
          ))}
          <div className={styles.sidePortail}>
            <a className={styles.portailBtn} href="#portail">
              Portail demandes scientifiques →
            </a>
          </div>
        </aside>

        <main className={styles.main}>
          {/* Commission */}
          <section className={styles.sec} id="commission">
            <div className={styles.secEye}><div className={styles.secBar} /><span>P-16</span></div>
            <h2 className={styles.sh2}>Commission de la recherche</h2>
            <p className={styles.sp}>La commission de la recherche scientifique supervise et coordonne les activités de recherche, les publications et les manifestations scientifiques de la faculté.</p>
          </section>

          {/* Labos */}
          <section className={styles.sec} id="labos">
            <div className={styles.secEye}><div className={styles.secBar} /><span>P-17</span></div>
            <h2 className={styles.sh2}>Laboratoires & Structures de recherche</h2>
            <div className={styles.laboGrid}>
              {labos.map(l => (
                <div key={l.id} className={styles.laboCard}>
                  <div className={styles.laboImg}>
                    <Image src="https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&auto=format&fit=crop&q=80" alt={l.name} fill style={{ objectFit: 'cover' }} />
                    <div className={styles.laboOv} />
                  </div>
                  <div className={styles.laboBody}>
                    <div className={styles.laboDept}>{l.dept}</div>
                    <div className={styles.laboName}>{l.name}</div>
                    <div className={styles.laboMeta}>
                      <span>{l.axes} axes de recherche</span>
                      <span>{l.membres} membres</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Publications */}
          <section className={styles.sec} id="publications">
            <div className={styles.secEye}><div className={styles.secBar} /><span>P-18</span></div>
            <h2 className={styles.sh2}>Publications & Communications</h2>
            <div className={styles.pubFilters}>
              {['Tous', 'Articles', 'Communications', 'Ouvrages'].map(f => (
                <button key={f} className={`${styles.pflt} ${f === 'Tous' ? styles.on : ''}`}>{f}</button>
              ))}
            </div>
            <div className={styles.pubList}>
              {[
                { title: 'Deep Learning for Moroccan Dialect NLP: A Comparative Study', authors: 'H. Hmayz, A. Khalil', revue: 'IEEE Access', year: '2025', type: 'Article' },
                { title: 'Distributed Big Data Processing with Apache Spark in Edge Computing', authors: 'M. Ouali, S. Fassi', revue: 'Journal of Big Data', year: '2024', type: 'Article' },
                { title: 'Valorisation des ressources halieutiques du littoral de Taroudant', authors: 'Y. Benchaib, N. Essai', revue: 'Revue Marocaine des Sciences', year: '2024', type: 'Communication' },
                { title: 'Méthodes d\'analyse qualité dans l\'agroalimentaire marocain', authors: 'O. Kettani', revue: 'AAAI Workshop', year: '2023', type: 'Communication' },
              ].map((p, i) => (
                <div key={i} className={styles.pubItem}>
                  <div className={styles.pubType}>{p.type}</div>
                  <div className={styles.pubTitle}>{p.title}</div>
                  <div className={styles.pubMeta}>{p.authors} · {p.revue} · {p.year}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Manifestations */}
          <section className={styles.sec} id="manifestations">
            <div className={styles.secEye}><div className={styles.secBar} /><span>P-20</span></div>
            <h2 className={styles.sh2}>Manifestations scientifiques</h2>
            <div className={styles.manifGrid}>
              {[
                { title: 'Séminaire international : IA & Enseignement supérieur', type: 'Séminaire', date: '18 mars 2026', lieu: 'FPT Taroudant', statut: 'À venir', img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80' },
                { title: 'Journée d\'études : Biotechnologies et développement durable', type: 'Journée', date: '14 fév 2026', lieu: 'FPT Taroudant', statut: 'Passé', img: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&auto=format&fit=crop&q=80' },
              ].map((m, i) => (
                <a key={i} className={styles.manifCard} href="#">
                  <div className={styles.manifImg}><Image src={m.img} alt={m.title} fill style={{ objectFit: 'cover' }} /><div className={styles.manifOv} /></div>
                  <div className={styles.manifBody}>
                    <div className={styles.manifStatus} style={{ background: m.statut === 'À venir' ? '#DCFCE7' : '#F1F5F9', color: m.statut === 'À venir' ? '#166534' : '#64748B' }}>{m.statut}</div>
                    <div className={styles.manifType}>{m.type}</div>
                    <div className={styles.manifTitle}>{m.title}</div>
                    <div className={styles.manifMeta}>{m.date} · {m.lieu}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Formation doctorale */}
          <section className={styles.sec} id="doctorat">
            <div className={styles.secEye}><div className={styles.secBar} /><span>P-22</span></div>
            <h2 className={styles.sh2}>Formation doctorale</h2>
            <div className={styles.docGrid}>
              <div className={styles.docImg}>
                <Image src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80" alt="Doctorat" fill style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.docContent}>
                <p className={styles.sp}>La FPT accueille des doctorants dans ses laboratoires de recherche. Les inscriptions se font en temps aménagé pour permettre aux professionnels de poursuivre leurs études.</p>
                <div className={styles.docBtns}>
                  <a className={styles.docBtn} href="#">Voir les sujets disponibles →</a>
                  <a className={styles.docBtnO} href="#">Dossier de candidature</a>
                </div>
              </div>
            </div>
          </section>

          {/* Stages PFE */}
          <section className={styles.sec} id="stages">
            <div className={styles.secEye}><div className={styles.secBar} /><span>P-23</span></div>
            <h2 className={styles.sh2}>Stages & PFE</h2>
            <div className={styles.stageGrid}>
              {[
                { title: 'Stage développement web fullstack', co: 'Tech Maroc SARL', dur: '6 mois', filiere: 'GI', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=80' },
                { title: 'Stage contrôle qualité agroalimentaire', co: 'Coopérative agricole Taroudant', dur: '3 mois', filiere: 'CACQ', img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&auto=format&fit=crop&q=80' },
                { title: 'Stage gestion comptable et financière', co: 'Cabinet Benali & Associés', dur: '2 mois', filiere: 'SEG', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop&q=80' },
              ].map((s, i) => (
                <a key={i} className={styles.stageCard} href="#">
                  <div className={styles.stageImg}><Image src={s.img} alt={s.title} fill style={{ objectFit: 'cover' }} /></div>
                  <div className={styles.stageBody}>
                    <span className={styles.stageFil}>{s.filiere}</span>
                    <div className={styles.stageTitle}>{s.title}</div>
                    <div className={styles.stageMeta}>{s.co} · {s.dur}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Portail */}
          <section className={styles.portailSec} id="portail">
            <div className={styles.portailImg}>
              <Image src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80" alt="Portail" fill style={{ objectFit: 'cover' }} />
              <div className={styles.portailOv} />
            </div>
            <div className={styles.portailContent}>
              <div className={styles.secEye} style={{ marginBottom: 12 }}><div className={styles.secBar} /><span style={{ color: '#F97316' }}>P-24 · Nouveau</span></div>
              <h2 className={styles.portailH2}>Portail des demandes scientifiques</h2>
              <p className={styles.portailP}>Soumettez vos demandes de financement de recherche, de partenariat scientifique ou d'accès aux équipements de la faculté.</p>
              <a className={styles.portailCta} href="#">Accéder au portail →</a>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  )
}
