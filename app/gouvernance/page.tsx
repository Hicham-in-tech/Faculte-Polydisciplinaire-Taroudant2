import Image from 'next/image'
import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { enseignants } from '@/lib/data'
import styles from './page.module.css'

export default function GouvernancePage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <div className={styles.hero}>
        <div className={styles.heroImg}>
          <Image src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1400&auto=format&fit=crop&q=80" alt="Gouvernance" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOv} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><div className={styles.eyeBar} /><span>P-25 · Nouveau</span></div>
          <h1 className={styles.h1}>Gouvernance & Juridique</h1>
          <p className={styles.heroP}>Conseil de faculté, règlement intérieur, textes législatifs et documents officiels.</p>
        </div>
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.sideTitle}>Sections</div>
          {[
            { href: '#conseil', label: 'Conseil de faculté' },
            { href: '#commissions', label: 'Commissions' },
            { href: '#reglement', label: 'Règlement intérieur' },
            { href: '#textes', label: 'Textes législatifs' },
            { href: '#documents', label: 'Documents utiles' },
            { href: '#associations', label: 'Associations' },
          ].map(l => (
            <a key={l.href} className={styles.sideLink} href={l.href}>{l.label}</a>
          ))}
        </aside>

        <main className={styles.main}>
          {/* Conseil */}
          <section className={styles.sec} id="conseil">
            <div className={styles.secEye}><div className={styles.secBar} /><span>Conseil de faculté</span></div>
            <h2 className={styles.sh2}>Conseil de faculté</h2>
            <p className={styles.sp}>Le conseil de faculté est l'organe délibérant de la Faculté Polydisciplinaire de Taroudant. Il se réunit régulièrement pour statuer sur les questions pédagogiques, administratives et scientifiques.</p>
            <div className={styles.membresGrid}>
              {enseignants.slice(0, 4).map(e => (
                <div key={e.id} className={styles.membreCard}>
                  <div className={styles.membreImg}><Image src={e.img} alt={e.nom} fill style={{ objectFit: 'cover' }} /></div>
                  <div className={styles.membreBody}>
                    <div className={styles.membreNom}>{e.nom}</div>
                    <div className={styles.membreRole}>{e.grade} · {e.dept}</div>
                    <div className={styles.membreQual}>Membre élu</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Commissions */}
          <section className={styles.sec} id="commissions">
            <div className={styles.secEye}><div className={styles.secBar} /><span>Commissions</span></div>
            <h2 className={styles.sh2}>Commissions du conseil</h2>
            <div className={styles.commGrid}>
              {[
                { title: 'Commission pédagogique', desc: "Supervise les programmes, les formations et les conditions d'enseignement." },
                { title: 'Commission de recherche', desc: 'Coordonne les activités de recherche et la politique scientifique de la faculté.' },
                { title: 'Commission des œuvres sociales', desc: 'Gère les affaires sociales des personnels et étudiants de la faculté.' },
                { title: 'Commission disciplinaire', desc: 'Traite les affaires disciplinaires des étudiants selon le règlement intérieur.' },
              ].map((c, i) => (
                <div key={i} className={styles.commCard}>
                  <div className={styles.commNum}>{String(i + 1).padStart(2, '0')}</div>
                  <div className={styles.commTitle}>{c.title}</div>
                  <div className={styles.commDesc}>{c.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Documents */}
          <section className={styles.sec} id="textes">
            <div className={styles.secEye}><div className={styles.secBar} /><span>Textes législatifs & Documents</span></div>
            <h2 className={styles.sh2}>Textes & Documents officiels</h2>
            <div className={styles.docList}>
              {[
                { title: 'Règlement intérieur de la FPT', type: 'Règlement', date: '2024', size: '245 Ko' },
                { title: 'Loi 01-00 sur l\'enseignement supérieur', type: 'Loi', date: '2000', size: '180 Ko' },
                { title: 'Cahier des normes pédagogiques', type: 'Normes', date: '2023', size: '412 Ko' },
                { title: 'Règlement des examens FPT 2025–2026', type: 'Règlement', date: '2025', size: '98 Ko' },
                { title: 'Charte de l\'étudiant UIZ', type: 'Charte', date: '2024', size: '156 Ko' },
                { title: 'Formulaire de demande de transfert', type: 'Formulaire', date: '2025', size: '42 Ko' },
                { title: 'Attestation de scolarité (modèle)', type: 'Formulaire', date: '2025', size: '35 Ko' },
              ].map((d, i) => (
                <a key={i} className={styles.docItem} href="#">
                  <div className={styles.docIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>
                  </div>
                  <div className={styles.docInfo}>
                    <div className={styles.docTitle}>{d.title}</div>
                    <div className={styles.docMeta}>{d.type} · {d.date} · {d.size}</div>
                  </div>
                  <div className={styles.docDl}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Associations */}
          <section className={styles.sec} id="associations">
            <div className={styles.secEye}><div className={styles.secBar} /><span>Associations</span></div>
            <h2 className={styles.sh2}>Associations de la faculté</h2>
            <div className={styles.assocGrid}>
              <div className={styles.assocCard}>
                <div className={styles.assocImg}><Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80" alt="REC" fill style={{ objectFit: 'cover' }} /></div>
                <div className={styles.assocBody}>
                  <div className={styles.assocName}>Research Ethics Committee (REC)</div>
                  <div className={styles.assocDesc}>Comité d'éthique de la recherche scientifique. Veille au respect des normes éthiques dans les projets de recherche menés à la FPT.</div>
                  <a className={styles.assocLink} href="#">En savoir plus →</a>
                </div>
              </div>
              <div className={styles.assocCard}>
                <div className={styles.assocImg}><Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&auto=format&fit=crop&q=80" alt="Oeuvres sociales" fill style={{ objectFit: 'cover' }} /></div>
                <div className={styles.assocBody}>
                  <div className={styles.assocName}>Association des œuvres sociales</div>
                  <div className={styles.assocDesc}>Association des personnels administratifs et enseignants. Gère les activités sociales, culturelles et solidaires au sein de la faculté.</div>
                  <a className={styles.assocLink} href="#">En savoir plus →</a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  )
}
