import styles from './Footer.module.css'

const navLinks = ['La Faculté', 'Départements', 'Actualités', 'Galerie', 'Contact']
const etudiantLinks = ['Avis & Admissions', 'Emplois du temps', 'Examens', 'Listes des groupes', 'Clubs & Associations']
const rechercheLinks = ['Laboratoires', 'Publications', 'Formation doctorale', 'Stages & PFE', 'Portail scientifique']

export default function Footer() {
  return (
    <footer>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <div className={styles.badge}>
              <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
                <path d="M16 3L4 8.5v7C4 22.8 9.3 28.8 16 30.5 22.7 28.8 28 22.8 28 15.5v-7L16 3z"
                  fill="rgba(255,255,255,.15)" stroke="rgba(255,255,255,.9)" strokeWidth="1.5"/>
                <text x="16" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="900" fontFamily="Georgia,serif">FPT</text>
              </svg>
            </div>
            <div>
              <div className={styles.bname}>Faculté Polydisciplinaire de Taroudant</div>
              <div className={styles.bsub}>Université Ibn Zohr · Maroc</div>
            </div>
          </div>
          <p className={styles.bp}>Ouverte en 2010, la FPT forme les étudiants du grand Sud marocain dans 5 domaines d'excellence académique et professionnelle.</p>
          <div className={styles.contacts}>
            <div className={styles.ci}>📍 BP 271, Taroudant 83000, Maroc</div>
            <div className={styles.ci}>📞 +212 (0)5 28 85 20 00</div>
            <div className={styles.ci}>✉ contact@fpt.uiz.ac.ma</div>
          </div>
        </div>
        <div>
          <div className={styles.colTitle}>Navigation</div>
          {navLinks.map(l => <a key={l} className={styles.lk} href="#">{l}</a>)}
        </div>
        <div>
          <div className={styles.colTitle}>Espace Étudiant</div>
          {etudiantLinks.map(l => <a key={l} className={styles.lk} href="#">{l}</a>)}
        </div>
        <div>
          <div className={styles.colTitle}>Recherche</div>
          {rechercheLinks.map(l => <a key={l} className={styles.lk} href="#">{l}</a>)}
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.copy}>© 2026 Faculté Polydisciplinaire de Taroudant · Université Ibn Zohr. Tous droits réservés.</div>
        <div className={styles.socs}>
          {['f', 'in', '▶', '✉'].map((s, i) => (
            <a key={i} className={styles.soc}>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
