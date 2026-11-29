// Seed script: inserts 30 courses per category (10 categories = 300 courses)
// with lessons and quizzes. Idempotent: clears existing courses first.
const db = require('./config/database');
const bcrypt = require('bcrypt');

// Ensure admin user
let admin = db.prepare("SELECT id FROM users WHERE role = 'admin'").get();
if (!admin) {
  const hash = bcrypt.hashSync('admin123', 10);
  const info = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)')
    .run('Administrateur', 'admin@skillup-progression.com', hash, 'admin');
  admin = { id: info.lastInsertRowid };
}

// Base courses: 10 per category
const base = [
  // 1. Informatique et technologies numériques
  { t: "Informatique générale", c: "Informatique et technologies numériques" },
  { t: "Programmation Python", c: "Informatique et technologies numériques" },
  { t: "Développement web", c: "Informatique et technologies numériques" },
  { t: "Développement mobile", c: "Informatique et technologies numériques" },
  { t: "Intelligence artificielle", c: "Informatique et technologies numériques" },
  { t: "Machine Learning", c: "Informatique et technologies numériques" },
  { t: "Cybersécurité", c: "Informatique et technologies numériques" },
  { t: "Analyse de données (Data Analytics)", c: "Informatique et technologies numériques" },
  { t: "Gestion des bases de données", c: "Informatique et technologies numériques" },
  { t: "Cloud Computing", c: "Informatique et technologies numériques" },
  // 2. Entrepreneuriat et business
  { t: "Entrepreneuriat", c: "Entrepreneuriat et business" },
  { t: "Création d'entreprise", c: "Entrepreneuriat et business" },
  { t: "Gestion d'entreprise", c: "Entrepreneuriat et business" },
  { t: "Élaboration d'un business plan", c: "Entrepreneuriat et business" },
  { t: "Gestion de projet", c: "Entrepreneuriat et business" },
  { t: "E-commerce", c: "Entrepreneuriat et business" },
  { t: "Business digital", c: "Entrepreneuriat et business" },
  { t: "Gestion des opérations", c: "Entrepreneuriat et business" },
  { t: "Stratégie commerciale", c: "Entrepreneuriat et business" },
  { t: "Innovation et développement des affaires", c: "Entrepreneuriat et business" },
  // 3. Banque, finance et assurance
  { t: "Fondamentaux de la banque", c: "Banque, finance et assurance" },
  { t: "Techniques bancaires", c: "Banque, finance et assurance" },
  { t: "Assurance", c: "Banque, finance et assurance" },
  { t: "Gestion des risques", c: "Banque, finance et assurance" },
  { t: "Comptabilité générale", c: "Banque, finance et assurance" },
  { t: "Comptabilité analytique", c: "Banque, finance et assurance" },
  { t: "Mathématiques financières", c: "Banque, finance et assurance" },
  { t: "Analyse financière", c: "Banque, finance et assurance" },
  { t: "Investissement", c: "Banque, finance et assurance" },
  { t: "Gestion de portefeuille", c: "Banque, finance et assurance" },
  // 4. Langues et communication
  { t: "Anglais", c: "Langues et communication" },
  { t: "Français", c: "Langues et communication" },
  { t: "Chinois (mandarin)", c: "Langues et communication" },
  { t: "Espagnol", c: "Langues et communication" },
  { t: "Italien", c: "Langues et communication" },
  { t: "Arabe", c: "Langues et communication" },
  { t: "Allemand", c: "Langues et communication" },
  { t: "Traduction", c: "Langues et communication" },
  { t: "Interprétation", c: "Langues et communication" },
  { t: "Communication professionnelle", c: "Langues et communication" },
  // 5. Marketing et commerce
  { t: "Marketing digital", c: "Marketing et commerce" },
  { t: "Community management", c: "Marketing et commerce" },
  { t: "Marketing stratégique", c: "Marketing et commerce" },
  { t: "Publicité en ligne", c: "Marketing et commerce" },
  { t: "SEO (référencement naturel)", c: "Marketing et commerce" },
  { t: "Vente et négociation", c: "Marketing et commerce" },
  { t: "Techniques de prospection", c: "Marketing et commerce" },
  { t: "Études de marché", c: "Marketing et commerce" },
  { t: "Branding", c: "Marketing et commerce" },
  { t: "Gestion de la relation client (CRM)", c: "Marketing et commerce" },
  // 6. Développement personnel et leadership
  { t: "Leadership", c: "Développement personnel et leadership" },
  { t: "Prise de parole en public", c: "Développement personnel et leadership" },
  { t: "Intelligence émotionnelle", c: "Développement personnel et leadership" },
  { t: "Gestion du temps", c: "Développement personnel et leadership" },
  { t: "Confiance en soi", c: "Développement personnel et leadership" },
  { t: "Esprit critique", c: "Développement personnel et leadership" },
  { t: "Résolution de problèmes", c: "Développement personnel et leadership" },
  { t: "Gestion du stress", c: "Développement personnel et leadership" },
  { t: "Travail en équipe", c: "Développement personnel et leadership" },
  { t: "Prise de décision", c: "Développement personnel et leadership" },
  // 7. Gestion, administration et ressources humaines
  { t: "Ressources humaines", c: "Gestion, administration et ressources humaines" },
  { t: "Administration des affaires", c: "Gestion, administration et ressources humaines" },
  { t: "Secrétariat bureautique", c: "Gestion, administration et ressources humaines" },
  { t: "Gestion administrative", c: "Gestion, administration et ressources humaines" },
  { t: "Gestion des stocks", c: "Gestion, administration et ressources humaines" },
  { t: "Logistique", c: "Gestion, administration et ressources humaines" },
  { t: "Gestion des achats", c: "Gestion, administration et ressources humaines" },
  { t: "Droit des affaires", c: "Gestion, administration et ressources humaines" },
  { t: "Droit du travail", c: "Gestion, administration et ressources humaines" },
  { t: "Gestion de la qualité", c: "Gestion, administration et ressources humaines" },
  // 8. Design, audiovisuel et création
  { t: "Design graphique", c: "Design, audiovisuel et création" },
  { t: "UI/UX Design", c: "Design, audiovisuel et création" },
  { t: "Montage vidéo", c: "Design, audiovisuel et création" },
  { t: "Photographie", c: "Design, audiovisuel et création" },
  { t: "Réalisation audiovisuelle", c: "Design, audiovisuel et création" },
  { t: "Animation 2D et 3D", c: "Design, audiovisuel et création" },
  { t: "Motion Design", c: "Design, audiovisuel et création" },
  { t: "Illustration numérique", c: "Design, audiovisuel et création" },
  { t: "Création de contenu", c: "Design, audiovisuel et création" },
  { t: "Design de présentation", c: "Design, audiovisuel et création" },
  // 9. Sciences, ingénierie et environnement
  { t: "Mathématiques appliquées", c: "Sciences, ingénierie et environnement" },
  { t: "Physique appliquée", c: "Sciences, ingénierie et environnement" },
  { t: "Chimie", c: "Sciences, ingénierie et environnement" },
  { t: "Biologie", c: "Sciences, ingénierie et environnement" },
  { t: "Énergies renouvelables", c: "Sciences, ingénierie et environnement" },
  { t: "Électronique", c: "Sciences, ingénierie et environnement" },
  { t: "Robotique", c: "Sciences, ingénierie et environnement" },
  { t: "Génie civil", c: "Sciences, ingénierie et environnement" },
  { t: "Agriculture moderne", c: "Sciences, ingénierie et environnement" },
  { t: "Gestion environnementale", c: "Sciences, ingénierie et environnement" },
  // 10. Métiers pratiques et compétences professionnelles
  { t: "Électricité", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Maintenance informatique", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Installation de réseaux informatiques", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Plomberie", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Maintenance automobile", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Cuisine et restauration", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Hôtellerie", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Tourisme", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Entrepreneuriat agricole", c: "Métiers pratiques et compétences professionnelles" },
  { t: "Premiers secours", c: "Métiers pratiques et compétences professionnelles" },
];

// Generate 30 courses per category: base 10 + 20 derived (Partie 2 & 3)
const courses = [];
for (const b of base) {
  courses.push({ t: b.t, c: b.c });
}
// Add 2 extra parts for each base course
for (const b of base) {
  for (let p = 2; p <= 3; p++) {
    courses.push({ t: `${b.t} - Partie ${p}`, c: b.c });
  }
}

function slugify(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const levels = ['beginner', 'beginner', 'intermediate', 'intermediate', 'intermediate', 'advanced', 'advanced', 'intermediate', 'beginner', 'advanced'];

// Clear existing course data
db.prepare('DELETE FROM lesson_progress').run();
db.prepare('DELETE FROM quiz_attempts').run();
db.prepare('DELETE FROM certificates').run();
db.prepare('DELETE FROM enrollments').run();
db.prepare('DELETE FROM payments').run();
db.prepare('DELETE FROM activation_codes').run();
db.prepare('DELETE FROM quiz_questions').run();
db.prepare('DELETE FROM quizzes').run();
db.prepare('DELETE FROM lessons').run();
db.prepare('DELETE FROM courses').run();

const insertCourse = db.prepare(`INSERT INTO courses (title, slug, description, price, level, category, published, created_by) VALUES (?,?,?,?,?,?,1,?)`);
const insertLesson = db.prepare(`INSERT INTO lessons (course_id, title, description, type, content_url, duration_minutes, position, is_free) VALUES (?,?,?,?,?,?,?,?)`);
const insertQuiz = db.prepare(`INSERT INTO quizzes (lesson_id, title, passing_score) VALUES (?,?,70)`);
const insertQ = db.prepare(`INSERT INTO quiz_questions (quiz_id, question, option_a, option_b, option_c, option_d, correct_option, position) VALUES (?,?,?,?,?,?,?,?)`);

let n = 0;
for (const item of courses) {
  const slug = slugify(item.t);
  const level = levels[n % levels.length];
  const desc = `Formation complète sur ${item.t}. Acquérez les connaissances fondamentales et les compétences pratiques pour maîtriser ${item.t.toLowerCase()} et progresser dans votre parcours professionnel.`;
  const info = insertCourse.run(item.t, slug, desc, 3030, level, item.c, admin.id);
  const courseId = info.lastInsertRowid;

  const l1 = insertLesson.run(courseId, 'Introduction et objectifs', 'Présentation du cours et des objectifs pédagogiques.', 'text', `Bienvenue dans la formation "${item.t}". Ce cours vous permettra d'acquérir les compétences essentielles en ${item.t.toLowerCase()}. À la fin de ce cours, vous serez capable de comprendre les concepts clés et de les appliquer dans un contexte professionnel.`, 15, 1, 1);
  const l2 = insertLesson.run(courseId, 'Cours 1 - Fondamentaux', 'Les concepts de base.', 'video', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 30, 2, 0);
  const l3 = insertLesson.run(courseId, 'Cours 2 - Mise en pratique', 'Application pratique des notions.', 'video', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 45, 3, 0);
  const l4 = insertLesson.run(courseId, 'Synthèse et conclusion', 'Récapitulatif et perspectives.', 'text', `Félicitations ! Vous avez terminé la formation ${item.t}. Vous maîtrisez maintenant les fondamentaux et pouvez poursuivre avec des formations avancées.`, 20, 4, 0);

  const quizInfo = insertQuiz.run(l4.lastInsertRowid, 'Quiz - ' + item.t);
  const qid = quizInfo.lastInsertRowid;
  insertQ.run(qid, `Quel est l'objectif principal de la formation "${item.t}" ?`, 'Acquérir des compétences pratiques', 'Apprendre à programmer uniquement', 'Obtenir un diplôme universitaire', 'Aucun objectif', 'a', 1);
  insertQ.run(qid, `La formation "${item.t}" fait partie de quelle catégorie ?`, item.c, 'Informatique', 'Marketing', 'Sciences', 'a', 2);
  insertQ.run(qid, 'Après avoir terminé ce cours, vous êtes capable de :', 'Appliquer les connaissances acquises', 'Rien de particulier', 'Seulement lire', 'Ignorer le sujet', 'a', 3);

  n++;
}

console.log(`Seeded ${courses.length} courses with lessons and quizzes.`);
console.log('Admin: admin@skillup-progression.com / admin123');
