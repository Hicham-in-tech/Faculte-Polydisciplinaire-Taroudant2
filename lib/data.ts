// ── DEPARTMENTS ──
export const departments = [
  {
    id: 'pc',
    name: 'Physique-Chimie',
    nameAr: 'الفيزياء والكيمياء',
    count: 7,
    img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&auto=format&fit=crop&q=80',
    color: '#1A4F8A',
  },
  {
    id: 'mi',
    name: 'Math & Informatique',
    nameAr: 'الرياضيات والمعلوميات',
    count: 4,
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&auto=format&fit=crop&q=80',
    color: '#0F6E56',
  },
  {
    id: 'shs',
    name: 'Sciences Humaines & Sociales',
    nameAr: 'العلوم الإنسانية والاجتماعية',
    count: 7,
    img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&auto=format&fit=crop&q=80',
    color: '#E8500A',
  },
  {
    id: 'seg',
    name: 'Sciences Éco & Gestion',
    nameAr: 'العلوم الاقتصادية والتدبير',
    count: 5,
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&auto=format&fit=crop&q=80',
    color: '#7C3AED',
  },
  {
    id: 'st',
    name: 'Sciences & Techniques',
    nameAr: 'العلوم والتقنيات',
    count: 5,
    img: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&auto=format&fit=crop&q=80',
    color: '#DC2626',
  },
]

// ── FORMATIONS ──
export const formations = [
  {
    id: 'bdia',
    type: 'master' as const,
    badge: 'Master',
    dept: 'Math & Informatique',
    name: 'Big Data & Intelligence Artificielle',
    dur: '4 semestres',
    mode: 'Initial · TA',
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'gi',
    type: 'licence' as const,
    badge: 'Licence',
    dept: 'Math & Informatique',
    name: 'Génie Informatique',
    dur: '6 semestres',
    mode: 'Initial',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'mci',
    type: 'master' as const,
    badge: 'Master',
    dept: 'Sciences Éco & Gestion',
    name: 'Management & Commerce International',
    dur: '4 semestres',
    mode: 'Initial',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'agro',
    type: 'lp' as const,
    badge: 'Licence Pro',
    dept: 'Sciences & Techniques',
    name: 'Agroalimentaire',
    dur: '6 semestres',
    mode: 'Pro',
    img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'macq',
    type: 'master' as const,
    badge: 'Master',
    dept: 'Physique-Chimie',
    name: "Méthodes d'Analyse & Contrôle Qualité",
    dur: '4 semestres',
    mode: 'Initial · TA',
    img: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'md',
    type: 'licence' as const,
    badge: 'Licence',
    dept: 'Sciences Humaines',
    name: 'Média Digital',
    dur: '6 semestres',
    mode: 'Initial',
    img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'sotn',
    type: 'master' as const,
    badge: 'Master',
    dept: 'Sciences Éco & Gestion',
    name: 'Stratégie des Organisations & Transformation Numérique',
    dur: '4 semestres',
    mode: 'Initial',
    img: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'sie',
    type: 'licence' as const,
    badge: 'Licence',
    dept: 'Physique-Chimie',
    name: "Sciences & Ingénierie de l'Eau",
    dur: '6 semestres',
    mode: 'Initial',
    img: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'lea',
    type: 'lp' as const,
    badge: 'Licence Pro',
    dept: 'Sciences Humaines',
    name: 'Langues Étrangères Appliquées',
    dur: '6 semestres',
    mode: 'Pro',
    img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
  },
]

// ── ACTUALITÉS ──
export const actualites = [
  {
    id: 1,
    cat: 'Événement',
    catType: 'event' as const,
    title: 'Séminaire international : IA et enseignement supérieur',
    date: '18 mars 2026',
    img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    excerpt: "La FPT organise un séminaire international sur les tendances actuelles de l'enseignement supérieur à l'ère de l'intelligence artificielle.",
  },
  {
    id: 2,
    cat: 'Inscription',
    catType: 'inscr' as const,
    title: 'Inscription doctorat en temps aménagé 2025/2026 — 2ème liste',
    date: '23 fév 2026',
    img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&auto=format&fit=crop&q=80',
    excerpt: "Publication de la deuxième liste des candidats admis en doctorat temps aménagé pour l'année universitaire 2025/2026.",
  },
  {
    id: 3,
    cat: 'Avis',
    catType: 'avis' as const,
    title: 'توقيت الدراسة خلال شهر رمضان المبارك',
    date: '17 fév 2026',
    img: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=400&auto=format&fit=crop&q=80',
    excerpt: 'إعلان هام بخصوص توقيت الدراسة والأنشطة الأكاديمية خلال شهر رمضان المبارك.',
  },
  {
    id: 4,
    cat: 'Événement',
    catType: 'event' as const,
    title: 'Casting — Appel à candidatures étudiants FPT',
    date: '11 fév 2026',
    img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=80',
    excerpt: 'La FPT lance un appel à candidatures pour les étudiants souhaitant participer à un projet audiovisuel de promotion de la faculté.',
  },
]

// ── AVIS ──
export const avis = [
  { id: 1, title: 'إعلان المجلس التأديبي للطلبة', filiere: 'Général', date: '09/03/2026', color: '#E8500A' },
  { id: 2, title: 'Avis étudiants GEMD S4 — Introduction à la GRH', filiere: 'E-BMD', date: '09/03/2026', color: '#2563B0' },
  { id: 3, title: 'Rattrapage module Chimie des solutions BBE S2', filiere: 'BBE', date: '04/03/2026', color: '#1D9E75' },
  { id: 4, title: 'Emploi du temps GI S2 — Groupes 1 et 2 mis à jour', filiere: 'GI', date: '01/03/2026', color: '#7C3AED' },
  { id: 5, title: 'انطلاق دروس الدورة الربيعية 2025–2026', filiere: 'Tous', date: '14/02/2026', color: '#0F6E56' },
]

// ── ENSEIGNANTS ──
export const enseignants = [
  { id: 1, nom: 'Pr. Hassan H.', grade: 'PES', dept: 'Math & Informatique', spec: 'Big Data', img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&auto=format&fit=crop&q=80' },
  { id: 2, nom: 'Pr. Aicha K.', grade: 'PH', dept: 'Math & Informatique', spec: 'Algorithmique', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80' },
  { id: 3, nom: 'Dr. Mohamed O.', grade: 'PA', dept: 'Physique-Chimie', spec: 'Chimie Analytique', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80' },
  { id: 4, nom: 'Pr. Sara F.', grade: 'PES', dept: 'Sciences Éco', spec: 'Management', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80' },
  { id: 5, nom: 'Dr. Youssef B.', grade: 'PA', dept: 'Sciences Humaines', spec: 'Médias Digitaux', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80' },
  { id: 6, nom: 'Pr. Nadia E.', grade: 'PH', dept: 'Sciences & Techniques', spec: 'Biotechnologie', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80' },
]

// ── LABOS ──
export const labos = [
  { id: 1, name: 'LTI — Laboratoire Traitement de l\'Information', dept: 'Math & Info', axes: 3, membres: 8 },
  { id: 2, name: 'LCPQ — Chimie Physique & Qualité', dept: 'Physique-Chimie', axes: 2, membres: 6 },
  { id: 3, name: 'LGES — Gestion & Économie du Territoire', dept: 'Éco & Gestion', axes: 2, membres: 5 },
  { id: 4, name: 'LSBT — Sciences du Vivant & Biotechnologies', dept: 'Sciences & Techniques', axes: 3, membres: 7 },
]

// ── CLUBS ──
export const clubs = [
  { id: 1, name: 'Club Informatique FPT', desc: 'Développement, programmation et nouvelles technologies', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&auto=format&fit=crop&q=80' },
  { id: 2, name: 'Club Environnement', desc: 'Sensibilisation au développement durable et à l\'écologie', img: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&auto=format&fit=crop&q=80' },
  { id: 3, name: 'Club Culture & Arts', desc: 'Théâtre, musique, expression artistique et culturelle', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=80' },
]

// ── STATS ──
export const stats = [
  { num: 5000, suffix: '+', label: 'Étudiants' },
  { num: 16, suffix: '+', label: "Années d'excellence" },
  { num: 25, suffix: '', label: 'Filières de formation' },
  { num: 95, suffix: '%', label: "Taux d'insertion" },
]
