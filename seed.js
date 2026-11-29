require('dotenv').config();
const db = require('./config/database');
const bcrypt = require('bcrypt');

// Ensure admin exists
let admin = db.prepare("SELECT id FROM users WHERE email = 'admin@skillup-progression.com'").get();
if (!admin) {
  const hash = bcrypt.hashSync('admin123', 10);
  const info = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run('Administrateur', 'admin@skillup-progression.com', hash, 'admin');
  admin = { id: info.lastInsertRowid };
}

// Update existing demo course price to 3030 FCFA
db.prepare("UPDATE courses SET price = 4000 WHERE slug = 'demo-javascript'").run();

const PRICE = 3030;

const courses = [
  {
    title: 'Maîtriser JavaScript',
    slug: 'demo-javascript',
    description: 'Une formation complète pour apprendre JavaScript de zéro à expert. Vidéos, exercices et quiz.',
    level: 'beginner', category: 'Programmation',
    lessons: [
      { title: 'Introduction à JavaScript', type: 'video', content_url: 'https://www.youtube.com/watch?v=W6NZfCO5SIk', desc: 'Découvrez ce qu\'est JavaScript et son rôle dans le web.', dur: 8, pos: 0, free: 1 },
      { title: 'Variables et types', type: 'video', content_url: 'https://www.youtube.com/watch?v=edlP76KMCEk', desc: 'Apprenez à déclarer et utiliser des variables.', dur: 12, pos: 1, free: 0 },
      { title: 'Les fonctions', type: 'text', content_url: 'Une fonction est un bloc de code réutilisable.\n\nfunction addition(a, b) {\n  return a + b;\n}\nconsole.log(addition(2, 3)); // 5', desc: 'Comprendre les fonctions.', dur: 10, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Introduction', passing: 70, questions: [
      { q: 'JavaScript est un langage...', a: 'Compilé', b: 'Interprété', c: 'Les deux', d: 'Aucun', correct: 'b' },
      { q: 'Quel mot-clé déclare une variable modifiable ?', a: 'const', b: 'let', c: 'fix', d: 'var2', correct: 'b' },
    ]}
  },
  {
    title: 'Communication professionnelle',
    slug: 'communication-professionnelle',
    description: 'Maîtrisez l\'art de la communication en entreprise : présentation, négociation, gestion des conflits et prise de parole en public.',
    level: 'beginner', category: 'Communication',
    lessons: [
      { title: 'Les bases de la communication', type: 'video', content_url: 'https://www.youtube.com/watch?v=HAnw168huqA', desc: 'Introduction à la communication verbale et non verbale.', dur: 10, pos: 0, free: 1 },
      { title: 'Prise de parole en public', type: 'text', content_url: 'La prise de parole en public nécessite préparation et confiance en soi.\n\nConseils :\n- Respirez profondément\n- Structurez votre discours\n- Regardez l\'audience\n- Utilisez des pauses', desc: 'Techniques pour parler en public.', dur: 15, pos: 1, free: 0 },
      { title: 'Négociation et persuasion', type: 'video', content_url: 'https://www.youtube.com/watch?v=r8F5Ht556cM', desc: 'Techniques de négociation efficace.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Communication', passing: 70, questions: [
      { q: 'Quel est l\'élément le plus important en communication ?', a: 'Le vocabulaire', b: 'L\'écoute active', c: 'La vitesse', d: 'Le volume', correct: 'b' },
      { q: 'La communication non verbale représente environ :', a: '10%', b: '30%', c: '55%', d: '90%', correct: 'c' },
    ]}
  },
  {
    title: 'Anglais des affaires',
    slug: 'anglais-des-affaires',
    description: 'Améliorez votre anglais professionnel : emails, réunions, présentations et négociations en anglais.',
    level: 'intermediate', category: 'Langues étrangères',
    lessons: [
      { title: 'Vocabulaire professionnel', type: 'text', content_url: 'Mots essentiels des affaires :\n- Meeting (réunion)\n- Deadline (échéance)\n- Stakeholder (partie prenante)\n- Revenue (chiffre d\'affaires)\n- Profit (bénéfice)', desc: 'Vocabulaire clé des affaires en anglais.', dur: 8, pos: 0, free: 1 },
      { title: 'Rédiger un email professionnel', type: 'video', content_url: 'https://www.youtube.com/watch?v=8r6G8H8xXqE', desc: 'Structure et formules pour des emails professionnels.', dur: 12, pos: 1, free: 0 },
      { title: 'Conduire une réunion en anglais', type: 'video', content_url: 'https://www.youtube.com/watch?v=5MgBikgcWnY', desc: 'Phrases et expressions pour animer une réunion.', dur: 15, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Anglais', passing: 70, questions: [
      { q: 'Comment dit-on "échéance" en anglais ?', a: 'Deadline', b: 'Timeline', c: 'Milestone', d: 'Schedule', correct: 'a' },
      { q: 'Quelle formule pour ouvrir un email professionnel ?', a: 'Hey!', b: 'Dear Sir/Madam', c: 'What\'s up?', d: 'Yo!', correct: 'b' },
    ]}
  },
  {
    title: 'Espagnol débutant',
    slug: 'espagnol-debutant',
    description: 'Apprenez l\'espagnol de base : salutations, présentation, vocabulaire quotidien et grammaire essentielle.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'Salutations et présentations', type: 'video', content_url: 'https://www.youtube.com/watch?v=7pX6YqYj7XQ', desc: 'Bonjour, comment ça va, je m\'appelle...', dur: 10, pos: 0, free: 1 },
      { title: 'Vocabulaire quotidien', type: 'text', content_url: 'Mots essentiels :\n- Hola (Bonjour)\n- Gracias (Merci)\n- Por favor (S\'il vous plaît)\n- Adiós (Au revoir)\n- Sí / No (Oui / Non)', desc: 'Vocabulaire de base en espagnol.', dur: 8, pos: 1, free: 0 },
    ],
    quiz: { title: 'Quiz - Espagnol', passing: 60, questions: [
      { q: 'Comment dit-on "Merci" en espagnol ?', a: 'Hola', b: 'Gracias', c: 'Adiós', d: 'Por favor', correct: 'b' },
    ]}
  },
  {
    title: 'Finance personnelle et budgétaire',
    slug: 'finance-personnelle',
    description: 'Gérez mieux votre argent : budgets, épargne, investissements et planification financière pour particuliers et entrepreneurs.',
    level: 'beginner', category: 'Finance',
    lessons: [
      { title: 'Établir un budget', type: 'video', content_url: 'https://www.youtube.com/watch?v=sVKQn2I4HDM', desc: 'Créer et suivre un budget personnel.', dur: 12, pos: 0, free: 1 },
      { title: 'Épargne et investissement', type: 'text', content_url: 'Règles d\'or :\n1. Payez-vous d\'abord (épargne automatique)\n2. Diversifiez vos investissements\n3. Évitez les dettes à taux élevé\n4. Planifiez à long terme', desc: 'Stratégies d\'épargne et d\'investissement.', dur: 10, pos: 1, free: 0 },
      { title: 'Crédit et gestion des dettes', type: 'video', content_url: 'https://www.youtube.com/watch?v=HQzoZfc3GwQ', desc: 'Comprendre et gérer ses crédits.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Finance', passing: 70, questions: [
      { q: 'Qu\'est-ce qu\'un budget ?', a: 'Une liste de dépenses', b: 'Un plan de revenus et dépenses', c: 'Un compte bancaire', d: 'Un investissement', correct: 'b' },
      { q: 'La règle 50/30/20 concerne :', a: 'Les impôts', b: 'La répartition du revenu', c: 'Les intérêts', d: 'Les crédits', correct: 'b' },
    ]}
  },
  {
    title: 'Comptabilité générale',
    slug: 'comptabilite-generale',
    description: 'Apprenez les bases de la comptabilité : bilan, compte de résultat, journal, grand livre et clôture des comptes.',
    level: 'intermediate', category: 'Comptabilité',
    lessons: [
      { title: 'Introduction à la comptabilité', type: 'video', content_url: 'https://www.youtube.com/watch?v=7P2qgq4h8uE', desc: 'Rôle et principes de la comptabilité.', dur: 12, pos: 0, free: 1 },
      { title: 'Le bilan comptable', type: 'text', content_url: 'Le bilan = Actif - Passif\n\nActif : ce que l\'entreprise possède\nPassif : ce que l\'entreprise doit\n\nExemple :\nActif : 100 000 FCFA\nPassif : 60 000 FCFA\nCapitaux propres : 40 000 FCFA', desc: 'Comprendre le bilan.', dur: 10, pos: 1, free: 0 },
      { title: 'Le compte de résultat', type: 'video', content_url: 'https://www.youtube.com/watch?v=9X6xK8xQ8xE', desc: 'Charges et produits.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Comptabilité', passing: 70, questions: [
      { q: 'Le bilan présente :', a: 'Les charges et produits', b: 'L\'actif et le passif', c: 'Les flux de trésorerie', d: 'Les salaires', correct: 'b' },
      { q: 'La partie double en comptabilité signifie :', a: 'Deux bilans', b: 'Chaque opération a un débit et un crédit', c: 'Deux exercices', d: 'Deux comptes', correct: 'b' },
    ]}
  },
  {
    title: 'Banque et services financiers',
    slug: 'banque-services-financiers',
    description: 'Découvrez le fonctionnement des banques, les produits bancaires, les crédits et la gestion de la relation clientèle bancaire.',
    level: 'intermediate', category: 'Banque',
    lessons: [
      { title: 'Le système bancaire', type: 'video', content_url: 'https://www.youtube.com/watch?v=4qjprDkJrjU', desc: 'Rôle des banques dans l\'économie.', dur: 12, pos: 0, free: 1 },
      { title: 'Produits bancaires', type: 'text', content_url: 'Produits courants :\n- Compte courant\n- Compte épargne\n- Crédit à la consommation\n- Crédit immobilier\n- Carte bancaire\n- Assurance vie', desc: 'Les différents produits bancaires.', dur: 10, pos: 1, free: 0 },
      { title: 'Octroi de crédit', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Processus et critères d\'octroi de crédit.', dur: 15, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Banque', passing: 70, questions: [
      { q: 'Quel document la banque demande pour ouvrir un compte ?', a: 'Un diplôme', b: 'Une pièce d\'identité', c: 'Un permis de conduire', d: 'Un CV', correct: 'b' },
      { q: 'Le taux d\'intérêt est :', a: 'Le prix du crédit', b: 'Un impôt', c: 'Un salaire', d: 'Une taxe', correct: 'a' },
    ]}
  },
  {
    title: 'Assurance : principes et produits',
    slug: 'assurance-principes-produits',
    description: 'Comprenez les mécanismes de l\'assurance, les types de contrats et la gestion des sinistres pour particuliers et entreprises.',
    level: 'intermediate', category: 'Assurance',
    lessons: [
      { title: 'Qu\'est-ce que l\'assurance ?', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Définition et principes de l\'assurance.', dur: 10, pos: 0, free: 1 },
      { title: 'Types d\'assurance', type: 'text', content_url: 'Principaux types :\n- Assurance vie\n- Assurance santé\n- Assurance automobile\n- Assurance habitation\n- Assurance professionnelle', desc: 'Les différents types d\'assurance.', dur: 8, pos: 1, free: 0 },
      { title: 'Gestion des sinistres', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Déclaration et indemnisation.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Assurance', passing: 70, questions: [
      { q: 'L\'assurance est un contrat de :', a: 'Vente', b: 'Transfert de risque', c: 'Location', d: 'Prêt', correct: 'b' },
      { q: 'La prime est :', a: 'L\'indemnité versée', b: 'Le prix de l\'assurance', c: 'Le sinistre', d: 'Le contrat', correct: 'b' },
    ]}
  },
  {
    title: 'Marketing digital',
    slug: 'marketing-digital',
    description: 'Stratégies de marketing en ligne : SEO, réseaux sociaux, email marketing, publicité payante et analytics.',
    level: 'beginner', category: 'Marketing',
    lessons: [
      { title: 'Introduction au marketing digital', type: 'video', content_url: 'https://www.youtube.com/watch?v=nU-IIXBWlS4', desc: 'Vue d\'ensemble du marketing digital.', dur: 10, pos: 0, free: 1 },
      { title: 'SEO et référencement', type: 'text', content_url: 'Le SEO (Search Engine Optimization) améliore la visibilité sur Google.\n\nPiliers :\n- Contenu de qualité\n- Mots-clés pertinents\n- Backlinks\n- Expérience utilisateur', desc: 'Bases du SEO.', dur: 8, pos: 1, free: 0 },
      { title: 'Réseaux sociaux', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Stratégie sur les réseaux sociaux.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Marketing', passing: 70, questions: [
      { q: 'SEO signifie :', a: 'Social Engine Optimization', b: 'Search Engine Optimization', c: 'Sales Engine Operation', d: 'Site Engine Optimization', correct: 'b' },
    ]}
  },
  {
    title: 'Gestion de projet',
    slug: 'gestion-de-projet',
    description: 'Méthodes et outils pour gérer des projets efficacement : planification, exécution, suivi et clôture.',
    level: 'intermediate', category: 'Management',
    lessons: [
      { title: 'Cycle de vie d\'un projet', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Initiation, planification, exécution, clôture.', dur: 10, pos: 0, free: 1 },
      { title: 'Méthodes Agile et Scrum', type: 'text', content_url: 'Agile : approche itérative et incrémentale.\nScrum : sprints, product backlog, daily standup.\n\nRôles :\n- Product Owner\n- Scrum Master\n- Équipe de développement', desc: 'Méthodes agiles.', dur: 12, pos: 1, free: 0 },
    ],
    quiz: { title: 'Quiz - Gestion de projet', passing: 70, questions: [
      { q: 'Un sprint dure généralement :', a: '1 jour', b: '1 à 4 semaines', c: '6 mois', d: '1 an', correct: 'b' },
    ]}
  },
  {
    title: 'Ressources humaines et recrutement',
    slug: 'ressources-humaines-recrutement',
    description: 'Fondamentaux des RH : recrutement, gestion des talents, paie, droit du travail et développement professionnel.',
    level: 'beginner', category: 'Ressources Humaines',
    lessons: [
      { title: 'Le processus de recrutement', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Étapes du recrutement.', dur: 12, pos: 0, free: 1 },
      { title: 'Droit du travail de base', type: 'text', content_url: 'Points clés :\n- Contrat de travail\n- Période d\'essai\n- Congés payés\n- Licenciement\n- Salaire minimum', desc: 'Bases du droit du travail.', dur: 10, pos: 1, free: 0 },
    ],
    quiz: { title: 'Quiz - RH', passing: 70, questions: [
      { q: 'Le contrat de travail définit :', a: 'Les horaires uniquement', b: 'Les droits et devoirs des parties', c: 'Le salaire uniquement', d: 'Les congés uniquement', correct: 'b' },
    ]}
  },
];

let added = 0;
for (const c of courses) {
  const existing = db.prepare('SELECT id FROM courses WHERE slug = ?').get(c.slug);
  if (existing) {
    // Update price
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

console.log(`Seed terminé. ${added} nouvelle(s) formation(s) ajoutée(s). Prix : ${PRICE} FCFA.`);
process.exit(0);
