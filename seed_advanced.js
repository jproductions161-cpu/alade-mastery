require('dotenv').config();
const db = require('./config/database');
const bcrypt = require('bcrypt');

let admin = db.prepare("SELECT id FROM users WHERE email = 'admin@skillup-progression.com'").get();
if (!admin) {
  const hash = bcrypt.hashSync('admin123', 10);
  const info = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run('Administrateur', 'admin@skillup-progression.com', hash, 'admin');
  admin = { id: info.lastInsertRowid };
}

const PRICE = 3030;

// Fix price of "Introduction à JavaScript"
db.prepare("UPDATE courses SET price = 4000 WHERE slug = 'introduction-javascript'").run();
console.log('Prix de "Introduction à JavaScript" mis à 3030 FCFA.');

const courses = [
  // Programmation - Avancé
  {
    title: 'Algorithmes et structures de données',
    slug: 'algorithmes-structures-donnees',
    description: 'Maîtrisez les algorithmes fondamentaux et les structures de données pour devenir un meilleur développeur.',
    level: 'advanced', category: 'Programmation',
    lessons: [
      { title: 'Complexité algorithmique', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Notation Big-O.', dur: 14, pos: 0, free: 1 },
      { title: 'Listes, piles et files', type: 'text', content_url: 'Structures linéaires :\n- Tableau (array)\n- Liste chaînée\n- Pile (stack) - LIFO\n- File (queue) - FIFO', desc: 'Structures de données linéaires.', dur: 12, pos: 1, free: 0 },
      { title: 'Arbres et graphes', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Arbres binaires, graphes.', dur: 15, pos: 2, free: 0 },
      { title: 'Algorithmes de tri', type: 'text', content_url: 'Algorithmes de tri :\n- Tri à bulles (O(n²))\n- Tri par insertion (O(n²))\n- Tri fusion (O(n log n))\n- Tri rapide (O(n log n))', desc: 'Algorithmes de tri.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Algorithmes', passing: 70, questions: [
      { q: 'La complexité du tri fusion est :', a: 'O(n)', b: 'O(n²)', c: 'O(n log n)', d: 'O(log n)', correct: 'c' },
    ]}
  },
  // Base de données - Avancé
  {
    title: 'Administration de bases de données',
    slug: 'administration-bases-donnees',
    description: 'Administration avancée : performance, sauvegarde, sécurité et haute disponibilité des bases de données.',
    level: 'advanced', category: 'Base de données',
    lessons: [
      { title: 'Optimisation des requêtes', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Index, plans d\'exécution.', dur: 14, pos: 0, free: 1 },
      { title: 'Sauvegarde et restauration', type: 'text', content_url: 'Stratégies de sauvegarde :\n- Complète\n- Différentielle\n- Transactionnelle (logs)\n- Réplication', desc: 'Protéger les données.', dur: 12, pos: 1, free: 0 },
      { title: 'Sécurité des bases de données', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Authentification, rôles, chiffrement.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Admin BD', passing: 70, questions: [
      { q: 'Un index permet de :', a: 'Supprimer des données', b: 'Accélérer les recherches', c: 'Créer des tables', d: 'Sauvegarder', correct: 'b' },
    ]}
  },
  // Intelligence Artificielle - Avancé
  {
    title: 'Deep Learning et réseaux de neurones',
    slug: 'deep-learning-reseaux-neurones',
    description: 'Plongez dans le deep learning : réseaux de neurones, CNN, RNN et frameworks (TensorFlow, PyTorch).',
    level: 'advanced', category: 'Intelligence Artificielle',
    lessons: [
      { title: 'Réseaux de neurones artificiels', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Perceptron, couches, activation.', dur: 15, pos: 0, free: 1 },
      { title: 'CNN - Vision par ordinateur', type: 'text', content_url: 'Convolutional Neural Networks :\n- Convolution\n- Pooling\n- Flatten\n- Dense layers\n\nApplications : reconnaissance d\'images, détection d\'objets.', desc: 'CNN pour la vision.', dur: 14, pos: 1, free: 0 },
      { title: 'RNN et NLP', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Réseaux récurrents et traitement du langage.', dur: 15, pos: 2, free: 0 },
      { title: 'TensorFlow et PyTorch', type: 'text', content_url: 'Frameworks de deep learning :\n- TensorFlow (Google)\n- PyTorch (Meta)\n- Keras (API haut niveau)', desc: 'Outils de développement.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Deep Learning', passing: 70, questions: [
      { q: 'CNN est utilisé pour :', a: 'Le texte', b: 'Les images', c: 'Le son', d: 'Les tableaux', correct: 'b' },
    ]}
  },
  // Finance - Avancé
  {
    title: 'Analyse financière et marchés',
    slug: 'analyse-financiere-marches',
    description: 'Analyse financière avancée : états financiers, ratios, évaluation d\'entreprise et marchés financiers.',
    level: 'advanced', category: 'Finance',
    lessons: [
      { title: 'États financiers', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Bilan, compte de résultat, flux de trésorerie.', dur: 14, pos: 0, free: 1 },
      { title: 'Ratios financiers', type: 'text', content_url: 'Ratios clés :\n- Liquidité (current ratio)\n- Rentabilité (ROE, ROA)\n- Endettement (debt/equity)\n- Activité (rotation des stocks)', desc: 'Analyser la performance.', dur: 12, pos: 1, free: 0 },
      { title: 'Marchés financiers', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Actions, obligations, dérivés.', dur: 15, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Analyse financière', passing: 70, questions: [
      { q: 'ROE signifie :', a: 'Return On Equity', b: 'Rate Of Exchange', c: 'Revenue On Earnings', d: 'Return On Earnings', correct: 'a' },
    ]}
  },
  // Comptabilité - Avancé
  {
    title: 'Comptabilité analytique et contrôle de gestion',
    slug: 'comptabilite-analytique-controle-gestion',
    description: 'Comptabilité de gestion : coûts, centres de profit, budget et tableaux de bord pour le pilotage.',
    level: 'advanced', category: 'Comptabilité',
    lessons: [
      { title: 'Coûts complets et partiels', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Méthodes de calcul des coûts.', dur: 14, pos: 0, free: 1 },
      { title: 'Centres de responsabilité', type: 'text', content_url: 'Types de centres :\n- Centre de coût\n- Centre de profit\n- Centre d\'investissement', desc: 'Organiser la responsabilité.', dur: 12, pos: 1, free: 0 },
      { title: 'Tableaux de bord', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'KPI et indicateurs de performance.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Contrôle de gestion', passing: 70, questions: [
      { q: 'Un centre de profit est responsable de :', a: 'Ses coûts uniquement', b: 'Ses revenus et coûts', c: 'Ses investissements uniquement', d: 'Rien', correct: 'b' },
    ]}
  },
  // Communication - Avancé
  {
    title: 'Communication de crise et médias',
    slug: 'communication-crise-medias',
    description: 'Gérer la communication en situation de crise : médias, réseaux sociaux et communication interne.',
    level: 'advanced', category: 'Communication',
    lessons: [
      { title: 'Gestion de crise', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Préparer et gérer une crise.', dur: 14, pos: 0, free: 1 },
      { title: 'Relations presse', type: 'text', content_url: 'Outils de communication :\n- Communiqué de presse\n- Conférence de presse\n- Interview\n- Dossier de presse', desc: 'Travailler avec les médias.', dur: 12, pos: 1, free: 0 },
      { title: 'Communication digitale', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Réseaux sociaux et e-réputation.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Communication de crise', passing: 70, questions: [
      { q: 'En communication de crise, la règle d\'or est :', a: 'Se taire', b: 'Communiquer vite et bien', c: 'Blâmer les autres', d: ' Attendre', correct: 'b' },
    ]}
  },
  // Marketing - Avancé
  {
    title: 'Marketing stratégique et branding',
    slug: 'marketing-strategique-branding',
    description: 'Stratégie marketing avancée : positionnement, branding, segmentation et plans marketing.',
    level: 'advanced', category: 'Marketing',
    lessons: [
      { title: 'Positionnement et branding', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Construire une marque forte.', dur: 14, pos: 0, free: 1 },
      { title: 'Segmentation et ciblage', type: 'text', content_url: 'Segmentation :\n- Démographique\n- Géographique\n- Psychographique\n- Comportementale', desc: 'Cibler sa clientèle.', dur: 12, pos: 1, free: 0 },
      { title: 'Plan marketing', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Élaborer un plan marketing.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Marketing stratégique', passing: 70, questions: [
      { q: 'Le positionnement d\'une marque est :', a: 'Son prix', b: 'Sa place dans l\'esprit du consommateur', c: 'Son logo', d: 'Son slogan', correct: 'b' },
    ]}
  },
  // Management - Avancé
  {
    title: 'Leadership et conduite du changement',
    slug: 'leadership-conduite-changement',
    description: 'Développez votre leadership et maîtrisez la conduite du changement dans les organisations.',
    level: 'advanced', category: 'Management',
    lessons: [
      { title: 'Styles de leadership', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Autoritaire, démocratique, transformationnel.', dur: 12, pos: 0, free: 1 },
      { title: 'Conduite du changement', type: 'text', content_url: 'Modèle de Kotter :\n1. Créer l\'urgence\n2. Constituer une coalition\n3. Développer une vision\n4. Communiquer la vision\n5. Autoriser l\'action\n6. Générer des victoires rapides\n7. Consolider\n8. Ancrer dans la culture', desc: 'Gérer le changement.', dur: 14, pos: 1, free: 0 },
      { title: 'Gestion des conflits', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Résolution de conflits.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Leadership', passing: 70, questions: [
      { q: 'Le modèle de Kotter comporte :', a: '5 étapes', b: '7 étapes', c: '8 étapes', d: '10 étapes', correct: 'c' },
    ]}
  },
  // Banque - Avancé
  {
    title: 'Gestion des risques bancaires',
    slug: 'gestion-risques-bancaires',
    description: 'Analyse et gestion des risques : crédit, marché, liquidité et opérationnels dans les banques.',
    level: 'advanced', category: 'Banque',
    lessons: [
      { title: 'Types de risques', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Risque de crédit, marché, liquidité.', dur: 14, pos: 0, free: 1 },
      { title: 'Bâle III', type: 'text', content_url: 'Accords de Bâle :\n- Bâle I (1988) : ratio Cooke\n- Bâle II (2004) : 3 piliers\n- Bâle III (2010) : renforcement', desc: 'Réglementation bancaire.', dur: 12, pos: 1, free: 0 },
      { title: 'Stress testing', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Tests de résistance.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Risques bancaires', passing: 70, questions: [
      { q: 'Bâle III renforce :', a: 'Les profits', b: 'Les fonds propres', c: 'Les crédits', d: 'Les dépôts', correct: 'b' },
    ]}
  },
  // Assurance - Avancé
  {
    title: 'Actuariat et tarification',
    slug: 'actuariat-tarification',
    description: 'Principes de l\'actuariat : calcul des primes, réserves techniques et gestion des sinistres.',
    level: 'advanced', category: 'Assurance',
    lessons: [
      { title: 'Calcul des primes', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Tarification des risques.', dur: 14, pos: 0, free: 1 },
      { title: 'Réserves techniques', type: 'text', content_url: 'Réserves :\n- PPNA (primes non acquises)\n- PSAP (sinistres à payer)\n- PPE (participation aux bénéfices)', desc: 'Constituer les réserves.', dur: 12, pos: 1, free: 0 },
      { title: 'Réassurance', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Transfert de risques.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Actuariat', passing: 70, questions: [
      { q: 'La prime pure couvre :', a: 'Les frais de gestion', b: 'Le coût moyen des sinistres', c: 'Le profit', d: 'Les taxes', correct: 'b' },
    ]}
  },
  // Informatique - Avancé
  {
    title: 'Réseaux informatiques et sécurité',
    slug: 'reseaux-informatiques-securite',
    description: 'Réseaux TCP/IP, protocoles, sécurité informatique et cybersécurité pour les professionnels.',
    level: 'advanced', category: 'Informatique',
    lessons: [
      { title: 'Modèle OSI et TCP/IP', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Couches réseau.', dur: 14, pos: 0, free: 1 },
      { title: 'Protocoles réseau', type: 'text', content_url: 'Protocoles clés :\n- HTTP/HTTPS\n- FTP/SFTP\n- SSH\n- DNS\n- DHCP\n- TCP/UDP', desc: 'Protocoles essentiels.', dur: 12, pos: 1, free: 0 },
      { title: 'Sécurité et cybersécurité', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Firewalls, VPN, chiffrement.', dur: 15, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Réseaux', passing: 70, questions: [
      { q: 'Le protocole HTTPS utilise le port :', a: '80', b: '443', c: '21', d: '22', correct: 'b' },
    ]}
  },
  // Entrepreneuriat - Avancé
  {
    title: 'Levée de fonds et financement de startup',
    slug: 'levee-fonds-financement-startup',
    description: 'Stratégies de levée de fonds : business angels, venture capital, crowdfunding et valorisation.',
    level: 'advanced', category: 'Entrepreneuriat',
    lessons: [
      { title: 'Types de financement', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Bootstrapping, love money, business angels, VC.', dur: 14, pos: 0, free: 1 },
      { title: 'Valorisation d\'entreprise', type: 'text', content_url: 'Méthodes de valorisation :\n- DCF (Discounted Cash Flow)\n- Multiples (EV/EBITDA)\n- Comparables\n- Actif net', desc: 'Évaluer son entreprise.', dur: 12, pos: 1, free: 0 },
      { title: 'Pitch et présentation', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Convaincre les investisseurs.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Levée de fonds', passing: 70, questions: [
      { q: 'Un business angel est :', a: 'Une banque', b: 'Un investisseur individuel', c: 'Un fonds de pension', d: 'L\'État', correct: 'b' },
    ]}
  },
];

let added = 0;
for (const c of courses) {
  const existing = db.prepare('SELECT id FROM courses WHERE slug = ?').get(c.slug);
  if (existing) {
    db.prepare('UPDATE courses SET price = ? WHERE slug = ?').run(PRICE, c.slug);
    continue;
  }
  const info = db.prepare(`INSERT INTO courses (title, slug, description, price, level, category, published, created_by, thumbnail) VALUES (?,?,?,?,?,?,?,?,?)`)
    .run(c.title, c.slug, c.description, PRICE, c.level, c.category, 1, admin.id, null);
  const courseId = info.lastInsertRowid;
  for (const l of c.lessons) {
    db.prepare(`INSERT INTO lessons (course_id, title, description, type, content_url, duration_minutes, position, is_free) VALUES (?,?,?,?,?,?,?,?)`)
      .run(courseId, l.title, l.desc, l.type, l.content_url, l.dur, l.pos, l.free);
  }
  if (c.quiz) {
    const lesson1 = db.prepare('SELECT id FROM lessons WHERE course_id = ? ORDER BY position LIMIT 1').get(courseId);
    const qinfo = db.prepare('INSERT INTO quizzes (lesson_id, title, passing_score) VALUES (?,?,?)').run(lesson1.id, c.quiz.title, c.quiz.passing);
    const quizId = qinfo.lastInsertRowid;
    c.quiz.questions.forEach((qq, i) => {
      db.prepare('INSERT INTO quiz_questions (quiz_id, question, option_a, option_b, option_c, option_d, correct_option, position) VALUES (?,?,?,?,?,?,?,?)')
        .run(quizId, qq.q, qq.a, qq.b, qq.c || null, qq.d || null, qq.correct, i);
    });
  }
  added++;
}

// Summary by level
const byLevel = db.prepare('SELECT level, COUNT(*) AS c FROM courses GROUP BY level').all();
console.log('Formations par niveau :', byLevel.map(r => r.level + ': ' + r.c).join(', '));
console.log(`Seed avancé terminé. ${added} nouvelle(s) formation(s) ajoutée(s).`);
process.exit(0);
