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

const courses = [
  // Informatique - Word, Excel, PowerPoint
  {
    title: 'Microsoft Word - Traitement de texte',
    slug: 'word-traitement-texte',
    description: 'Maîtrisez Microsoft Word : mise en forme, tableaux, publipostage, styles et modèles professionnels.',
    level: 'beginner', category: 'Informatique',
    lessons: [
      { title: 'Interface et bases', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Découverte de l\'interface Word.', dur: 10, pos: 0, free: 1 },
      { title: 'Mise en forme du texte', type: 'text', content_url: 'Polices, tailles, couleurs, gras, italique, souligné.\nAlignement : gauche, centré, droite, justifié.\nInterligne et espacement.', desc: 'Formater le texte.', dur: 8, pos: 1, free: 0 },
      { title: 'Tableaux et images', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Insérer et gérer tableaux et images.', dur: 12, pos: 2, free: 0 },
      { title: 'Publipostage', type: 'text', content_url: 'Le publipostage permet de créer des lettres types personnalisées.\n\nÉtapes :\n1. Préparer la source de données (Excel)\n2. Créer le document principal\n3. Insérer les champs de fusion\n4. Lancer la fusion', desc: 'Créer des mailings.', dur: 15, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Word', passing: 70, questions: [
      { q: 'Quel raccourci pour mettre en gras ?', a: 'Ctrl+B', b: 'Ctrl+G', c: 'Ctrl+I', d: 'Ctrl+U', correct: 'a' },
      { q: 'Le publipostage sert à :', a: 'Créer des tableaux', b: 'Envoyer des emails', c: 'Fusionner des données', d: 'Imprimer', correct: 'c' },
    ]}
  },
  {
    title: 'Microsoft Excel - Tableur',
    slug: 'excel-tableur',
    description: 'Maîtrisez Excel : formules, tableaux croisés dynamiques, graphiques et macros pour l\'analyse de données.',
    level: 'beginner', category: 'Informatique',
    lessons: [
      { title: 'Interface et saisie', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Découverte d\'Excel.', dur: 10, pos: 0, free: 1 },
      { title: 'Formules et fonctions', type: 'text', content_url: 'Formules de base :\n=SUM(A1:A10) - Somme\n=AVERAGE(A1:A10) - Moyenne\n=IF(A1>0,"Positif","Négatif") - Condition\n=VLOOKUP(...) - Recherche verticale', desc: 'Les formules essentielles.', dur: 12, pos: 1, free: 0 },
      { title: 'Tableaux croisés dynamiques', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Créer et utiliser les TCD.', dur: 15, pos: 2, free: 0 },
      { title: 'Graphiques', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Créer des graphiques professionnels.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Excel', passing: 70, questions: [
      { q: 'Quel symbole commence une formule ?', a: '=', b: '+', c: '#', d: '@', correct: 'a' },
      { q: 'TCD signifie :', a: 'Tableau de Calcul de Données', b: 'Tableau Croisé Dynamique', c: 'Traitement Complet de Données', d: 'Tableau de Contrôle de Données', correct: 'b' },
    ]}
  },
  {
    title: 'Microsoft PowerPoint - Présentation',
    slug: 'powerpoint-presentation',
    description: 'Créez des présentations professionnelles avec PowerPoint : diapositives, animations, transitions et présentation orale.',
    level: 'beginner', category: 'Informatique',
    lessons: [
      { title: 'Créer une présentation', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Bases de PowerPoint.', dur: 10, pos: 0, free: 1 },
      { title: 'Mise en page et design', type: 'text', content_url: 'Conseils de design :\n- 1 idée par diapositive\n- Peu de texte\n- Images de qualité\n- Cohérence des couleurs\n- Police lisible (min 24pt)', desc: 'Design de présentation.', dur: 8, pos: 1, free: 0 },
      { title: 'Animations et transitions', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Animer les diapositives.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - PowerPoint', passing: 70, questions: [
      { q: 'Combien de messages clés par diapositive ?', a: '1', b: '3 à 5', c: '10', d: 'Autant que possible', correct: 'a' },
    ]}
  },
  // Art et Design
  {
    title: 'Fondamentaux du Design Graphique',
    slug: 'design-graphique-fondamentaux',
    description: 'Apprenez les principes du design : couleur, typographie, composition, hiérarchie visuelle et outils numériques.',
    level: 'beginner', category: 'Art et Design',
    lessons: [
      { title: 'Théorie des couleurs', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Couleurs primaires, secondaires, complémentaires.', dur: 12, pos: 0, free: 1 },
      { title: 'Typographie', type: 'text', content_url: 'Principes typographiques :\n- Lisibilité\n- Hiérarchie (tailles)\n- Contraste\n- Alignement\n- Espacement (kerning, leading)', desc: 'Choisir et utiliser les polices.', dur: 10, pos: 1, free: 0 },
      { title: 'Composition et mise en page', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Règle des tiers, équilibre, rythme.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Design', passing: 70, questions: [
      { q: 'Les couleurs complémentaires sont :', a: 'Côte à côte sur le cercle', b: 'Opposées sur le cercle', c: 'Identiques', d: 'Aucune', correct: 'b' },
    ]}
  },
  {
    title: 'Adobe Photoshop - Retouche photo',
    slug: 'photoshop-retouche-photo',
    description: 'Maîtrisez Photoshop : calques, masques, retouche, couleur et montage photo professionnel.',
    level: 'intermediate', category: 'Art et Design',
    lessons: [
      { title: 'Interface et calques', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Comprendre les calques.', dur: 12, pos: 0, free: 1 },
      { title: 'Outils de sélection', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Sélectionner des zones.', dur: 10, pos: 1, free: 0 },
      { title: 'Retouche et couleur', type: 'text', content_url: 'Outils de retouche :\n- Tampon de duplication\n- Correcteur\n- Pinceau de guérison\n- Courbes et niveaux', desc: 'Retoucher les photos.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Photoshop', passing: 70, questions: [
      { q: 'Un calque permet de :', a: 'Imprimer', b: 'Travailler de manière non destructive', c: 'Sauvegarder', d: 'Fermer', correct: 'b' },
    ]}
  },
  // Éducation de base
  {
    title: 'Pédagogie et techniques d\'enseignement',
    slug: 'pedagogie-techniques-enseignement',
    description: 'Fondamentaux de la pédagogie : méthodes d\'enseignement, gestion de classe, évaluation et accompagnement des apprenants.',
    level: 'beginner', category: 'Éducation de base',
    lessons: [
      { title: 'Théories de l\'apprentissage', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Behaviorisme, cognitivisme, constructivisme.', dur: 12, pos: 0, free: 1 },
      { title: 'Gestion de classe', type: 'text', content_url: 'Principes de gestion de classe :\n- Établir des règles claires\n- Créer un climat positif\n- Gérer les comportements\n- Varier les activités', desc: 'Gérer sa classe.', dur: 10, pos: 1, free: 0 },
      { title: 'Évaluation des apprenants', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Types et méthodes d\'évaluation.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Pédagogie', passing: 70, questions: [
      { q: 'Le constructivisme est associé à :', a: 'Pavlov', b: 'Piaget', c: 'Skinner', d: 'Freud', correct: 'b' },
    ]}
  },
  {
    title: 'Alphabétisation et éducation des adultes',
    slug: 'alphabetisation-education-adultes',
    description: 'Méthodes d\'alphabétisation et d\'éducation des adultes : approches andragogiques, motivation et outils pédagogiques.',
    level: 'beginner', category: 'Éducation de base',
    lessons: [
      { title: 'Andragogie vs Pédagogie', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Différences entre enseignement aux enfants et aux adultes.', dur: 10, pos: 0, free: 1 },
      { title: 'Méthodes d\'alphabétisation', type: 'text', content_url: 'Approches :\n- Globale (mots entiers)\n- Syllabique (lettres et sons)\n- Mixte\n- Freinet', desc: 'Méthodes d\'alphabétisation.', dur: 12, pos: 1, free: 0 },
    ],
    quiz: { title: 'Quiz - Alphabétisation', passing: 60, questions: [
      { q: 'L\'andragogie concerne :', a: 'Les enfants', b: 'Les adolescents', c: 'Les adultes', d: 'Les bébés', correct: 'c' },
    ]}
  },
  // Base de données
  {
    title: 'Bases de données relationnelles (SQL)',
    slug: 'bases-donnees-relationnelles-sql',
    description: 'Apprenez SQL et la conception de bases de données relationnelles : tables, requêtes, jointures et normalisation.',
    level: 'intermediate', category: 'Base de données',
    lessons: [
      { title: 'Modèle relationnel', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Tables, clés primaires et étrangères.', dur: 12, pos: 0, free: 1 },
      { title: 'Requêtes SQL de base', type: 'text', content_url: 'SQL essentiel :\nSELECT * FROM users;\nSELECT name, email FROM users WHERE age > 18;\nINSERT INTO users (name, email) VALUES (\'Jean\', \'jean@mail.com\');\nUPDATE users SET name = \'Pierre\' WHERE id = 1;\nDELETE FROM users WHERE id = 2;', desc: 'CRUD en SQL.', dur: 14, pos: 1, free: 0 },
      { title: 'Jointures', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'INNER, LEFT, RIGHT JOIN.', dur: 12, pos: 2, free: 0 },
      { title: 'Normalisation', type: 'text', content_url: 'Formes normales :\n1NF : atomicité\n2NF : dépendance fonctionnelle complète\n3NF : pas de dépendance transitive', desc: 'Normaliser une base de données.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - SQL', passing: 70, questions: [
      { q: 'SQL signifie :', a: 'Structured Query Language', b: 'Simple Query Language', c: 'Standard Query Language', d: 'Sequential Query Language', correct: 'a' },
      { q: 'Une clé primaire est :', a: 'Une colonne optionnelle', b: 'Un identifiant unique', c: 'Un index', d: 'Une contrainte', correct: 'b' },
    ]}
  },
  {
    title: 'MongoDB - Base de données NoSQL',
    slug: 'mongodb-nosql',
    description: 'Découvrez MongoDB : documents, collections, requêtes et agrégations pour les bases de données NoSQL.',
    level: 'intermediate', category: 'Base de données',
    lessons: [
      { title: 'Introduction à NoSQL', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'NoSQL vs SQL.', dur: 10, pos: 0, free: 1 },
      { title: 'Documents et collections', type: 'text', content_url: 'MongoDB stocke des documents JSON.\n\ndb.users.insertOne({ name: "Jean", age: 30 })\ndb.users.find({ age: { $gt: 25 } })', desc: 'CRUD en MongoDB.', dur: 12, pos: 1, free: 0 },
    ],
    quiz: { title: 'Quiz - MongoDB', passing: 70, questions: [
      { q: 'MongoDB stocke des données sous forme de :', a: 'Tables', b: 'Documents JSON', c: 'Graphes', d: 'Clés-valeurs', correct: 'b' },
    ]}
  },
  // Anglais de l'administration et TICs
  {
    title: 'Anglais de l\'administration et TICs',
    slug: 'anglais-administration-tics',
    description: 'Anglais professionnel pour l\'administration et les technologies de l\'information : correspondance, rapports, réunions et vocabulaire technique.',
    level: 'intermediate', category: 'Langues étrangères',
    lessons: [
      { title: 'Vocabulaire administratif', type: 'text', content_url: 'Termes clés :\n- Memo (note de service)\n- Minutes (compte-rendu)\n- Agenda (ordre du jour)\n- Invoice (facture)\n- Receipt (reçu)\n- Approval (approbation)', desc: 'Vocabulaire administratif en anglais.', dur: 10, pos: 0, free: 1 },
      { title: 'Rédiger un rapport en anglais', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Structure d\'un rapport professionnel.', dur: 12, pos: 1, free: 0 },
      { title: 'Vocabulaire TIC', type: 'text', content_url: 'Termes TIC :\n- Hardware (matériel)\n- Software (logiciel)\n- Network (réseau)\n- Database (base de données)\n- Server (serveur)\n- Cloud (nuage)', desc: 'Vocabulaire des technologies de l\'information.', dur: 10, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Anglais Admin', passing: 70, questions: [
      { q: 'Comment dit-on "note de service" en anglais ?', a: 'Memo', b: 'Note', c: 'Letter', d: 'Report', correct: 'a' },
    ]}
  },
  // Banque et assurance (formations supplémentaires)
  {
    title: 'Microfinance et inclusion financière',
    slug: 'microfinance-inclusion-financiere',
    description: 'Comprenez la microfinance : crédits aux petits entrepreneurs, épargne, assurances et inclusion financière.',
    level: 'intermediate', category: 'Banque',
    lessons: [
      { title: 'Principes de la microfinance', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Histoire et principes.', dur: 12, pos: 0, free: 1 },
      { title: 'Crédit solidaire', type: 'text', content_url: 'Le crédit solidaire (group lending) :\n- Groupes de 5 à 10 personnes\n- Responsabilité solidaire\n- Pas de garantie matérielle\n- Taux d\'intérêt élevé', desc: 'Fonctionnement du crédit solidaire.', dur: 10, pos: 1, free: 0 },
    ],
    quiz: { title: 'Quiz - Microfinance', passing: 70, questions: [
      { q: 'La microfinance cible :', a: 'Les grandes entreprises', b: 'Les personnes exclues du système bancaire', c: 'Les gouvernements', d: 'Les banques', correct: 'b' },
    ]}
  },
  // Civilisations
  {
    title: 'Civilisation américaine',
    slug: 'civilisation-americaine',
    description: 'Histoire, culture, institutions et société des États-Unis : de la colonisation à nos jours.',
    level: 'intermediate', category: 'Civilisation',
    lessons: [
      { title: 'Histoire des États-Unis', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'De la colonisation à l\'indépendance.', dur: 15, pos: 0, free: 1 },
      { title: 'Institutions politiques', type: 'text', content_url: 'Le système politique américain :\n- Constitution (1787)\n- Président (pouvoir exécutif)\n- Congrès (pouvoir législatif)\n- Cour Suprême (pouvoir judiciaire)\n- Fédéralisme', desc: 'Institutions américaines.', dur: 12, pos: 1, free: 0 },
      { title: 'Culture et société', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Valeurs, diversité, culture populaire.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Civilisation américaine', passing: 70, questions: [
      { q: 'En quelle année les États-Unis ont-ils déclaré leur indépendance ?', a: '1776', b: '1789', c: '1812', d: '1865', correct: 'a' },
    ]}
  },
  {
    title: 'Civilisation africaine',
    slug: 'civilisation-africaine',
    description: 'Histoire, cultures et civilisations de l\'Afrique : royaumes anciens, colonisation, indépendances et Afrique contemporaine.',
    level: 'intermediate', category: 'Civilisation',
    lessons: [
      { title: 'Grands royaumes africains', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Mali, Songhaï, Ghana, Kongo.', dur: 15, pos: 0, free: 1 },
      { title: 'Colonisation et résistances', type: 'text', content_url: 'La colonisation de l\'Afrique :\n- Conférence de Berlin (1884-1885)\n- Résistances africaines\n- Exploitation économique\n- Impact culturel', desc: 'Période coloniale.', dur: 12, pos: 1, free: 0 },
      { title: 'Afrique contemporaine', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Indépendances et défis actuels.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Civilisation africaine', passing: 70, questions: [
      { q: 'L\'Empire du Mali a été fondé par :', a: 'Sundiata Keïta', b: 'Mansa Moussa', c: 'Chaka Zulu', d: 'Samori Touré', correct: 'a' },
    ]}
  },
  {
    title: 'Civilisation britannique',
    slug: 'civilisation-britannique',
    description: 'Histoire, culture et institutions du Royaume-Uni : de la monarchie à la société moderne.',
    level: 'intermediate', category: 'Civilisation',
    lessons: [
      { title: 'Histoire du Royaume-Uni', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'De l\'Empire britannique à nos jours.', dur: 15, pos: 0, free: 1 },
      { title: 'Institutions britanniques', type: 'text', content_url: 'Le système politique britannique :\n- Monarchie constitutionnelle\n- Parlement (House of Commons, House of Lords)\n- Premier ministre\n- Commonwealth', desc: 'Institutions du Royaume-Uni.', dur: 12, pos: 1, free: 0 },
      { title: 'Culture britannique', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Traditions, littérature, musique.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Civilisation britannique', passing: 70, questions: [
      { q: 'Le Royaume-Uni est composé de :', a: '2 pays', b: '3 pays', c: '4 pays', d: '5 pays', correct: 'c' },
    ]}
  },
  // Intelligence Artificielle
  {
    title: 'Introduction à l\'Intelligence Artificielle',
    slug: 'introduction-intelligence-artificielle',
    description: 'Découvrez l\'IA : machine learning, deep learning, NLP et applications pratiques pour les débutants.',
    level: 'beginner', category: 'Intelligence Artificielle',
    lessons: [
      { title: 'Qu\'est-ce que l\'IA ?', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Définition et histoire de l\'IA.', dur: 12, pos: 0, free: 1 },
      { title: 'Machine Learning', type: 'text', content_url: 'Le Machine Learning permet aux machines d\'apprendre à partir de données.\n\nTypes :\n- Supervisé (classification, régression)\n- Non supervisé (clustering)\n- Par renforcement', desc: 'Bases du machine learning.', dur: 14, pos: 1, free: 0 },
      { title: 'Deep Learning et réseaux de neurones', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Réseaux de neurones et deep learning.', dur: 15, pos: 2, free: 0 },
      { title: 'Applications de l\'IA', type: 'text', content_url: 'Applications courantes :\n- Reconnaissance d\'images\n- Traitement du langage naturel\n- Véhicules autonomes\n- Recommandations (Netflix, Amazon)\n- Chatbots', desc: 'Cas d\'usage de l\'IA.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - IA', passing: 70, questions: [
      { q: 'Le Machine Learning est :', a: 'Une branche de l\'IA', b: 'Un langage de programmation', c: 'Un système d\'exploitation', d: 'Un navigateur', correct: 'a' },
      { q: 'ChatGPT est un exemple de :', a: 'Vision par ordinateur', b: 'Traitement du langage naturel', c: 'Robotique', d: 'Base de données', correct: 'b' },
    ]}
  },
  // Entrepreneuriat
  {
    title: 'Entrepreneuriat et création d\'entreprise',
    slug: 'entrepreneuriat-creation-entreprise',
    description: 'De l\'idée au lancement : business plan, financement, marketing, gestion et croissance de votre entreprise.',
    level: 'beginner', category: 'Entrepreneuriat',
    lessons: [
      { title: 'De l\'idée au projet', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Valider son idée d\'entreprise.', dur: 12, pos: 0, free: 1 },
      { title: 'Business plan', type: 'text', content_url: 'Sections d\'un business plan :\n1. Résumé exécutif\n2. Présentation de l\'entreprise\n3. Étude de marché\n4. Stratégie marketing\n5. Plan financier\n6. Équipe', desc: 'Rédiger un business plan.', dur: 14, pos: 1, free: 0 },
      { title: 'Financement', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Sources de financement.', dur: 12, pos: 2, free: 0 },
      { title: 'Lancement et croissance', type: 'text', content_url: 'Étapes du lancement :\n- Immatriculation\n- Ouverture de compte\n- Premiers clients\n- Fidélisation\n- Scaling', desc: 'Lancer et développer.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Entrepreneuriat', passing: 70, questions: [
      { q: 'Le business plan sert à :', a: 'Vendre des produits', b: 'Planifier et convaincre les investisseurs', c: 'Payer les impôts', d: 'Recruter', correct: 'b' },
    ]}
  },
  // Métrologie
  {
    title: 'Métrologie et mesures',
    slug: 'metrologie-mesures',
    description: 'Principes de la métrologie : systèmes de mesure, instruments, incertitudes et étalonnage.',
    level: 'intermediate', category: 'Métrologie',
    lessons: [
      { title: 'Système international (SI)', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Unités de base du SI.', dur: 12, pos: 0, free: 1 },
      { title: 'Instruments de mesure', type: 'text', content_url: 'Instruments courants :\n- Règle et pied à coulisse\n- Micromètre\n- Balance\n- Thermomètre\n- Manomètre', desc: 'Instruments de mesure.', dur: 10, pos: 1, free: 0 },
      { title: 'Incertitude de mesure', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Calculer l\'incertitude.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Métrologie', passing: 70, questions: [
      { q: 'L\'unité de longueur du SI est :', a: 'Le centimètre', b: 'Le mètre', c: 'Le kilomètre', d: 'Le millimètre', correct: 'b' },
    ]}
  },
  // Génie écologie et aménagement de territoire
  {
    title: 'Génie écologique et aménagement du territoire',
    slug: 'genie-ecologique-amenagement-territoire',
    description: 'Écologie appliquée, gestion des ressources naturelles et aménagement durable du territoire.',
    level: 'intermediate', category: 'Génie écologique',
    lessons: [
      { title: 'Écosystèmes et biodiversité', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Fonctionnement des écosystèmes.', dur: 14, pos: 0, free: 1 },
      { title: 'Aménagement durable', type: 'text', content_url: 'Principes de l\'aménagement durable :\n- Préserver les ressources\n- Limiter l\'artificialisation\n- Favoriser la mixité fonctionnelle\n- Intégrer le paysage', desc: 'Aménager durablement.', dur: 12, pos: 1, free: 0 },
      { title: 'Gestion des déchets', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Tri, recyclage, valorisation.', dur: 10, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Écologie', passing: 70, questions: [
      { q: 'Le développement durable repose sur :', a: '1 pilier', b: '2 piliers', c: '3 piliers', d: '4 piliers', correct: 'c' },
    ]}
  },
  // Management des organisations
  {
    title: 'Management des organisations et durabilité',
    slug: 'management-organisations-durabilite',
    description: 'Management moderne : leadership, stratégie, RH, RSE et produits durables pour les organisations.',
    level: 'intermediate', category: 'Management',
    lessons: [
      { title: 'Théories du management', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Taylor, Fayol, Mintzberg.', dur: 12, pos: 0, free: 1 },
      { title: 'Leadership et motivation', type: 'text', content_url: 'Styles de leadership :\n- Autoritaire\n- Démocratique\n- Laisser-faire\n- Transformationnel', desc: 'Motiver les équipes.', dur: 10, pos: 1, free: 0 },
      { title: 'RSE et durabilité', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Responsabilité sociétale des entreprises.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Management', passing: 70, questions: [
      { q: 'La RSE signifie :', a: 'Rendement Social des Entreprises', b: 'Responsabilité Sociétale des Entreprises', c: 'Ressources et Stratégies d\'Entreprise', d: 'Règles et Standards d\'Entreprise', correct: 'b' },
    ]}
  },
  // Anthropologie
  {
    title: 'Anthropologie culturelle',
    slug: 'anthropologie-culturelle',
    description: 'Étude des cultures humaines : rites, croyances, parenté, économie et politique dans les sociétés.',
    level: 'intermediate', category: 'Anthropologie',
    lessons: [
      { title: 'Qu\'est-ce que l\'anthropologie ?', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Définition et branches.', dur: 12, pos: 0, free: 1 },
      { title: 'Parenté et famille', type: 'text', content_url: 'Systèmes de parenté :\n- Patrilinéaire\n- Matrilinéaire\n- Bilatéral\n- Clan et lignage', desc: 'Organisation familiale.', dur: 10, pos: 1, free: 0 },
      { title: 'Rites et cérémonies', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Rites de passage, rituels.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Anthropologie', passing: 70, questions: [
      { q: 'L\'anthropologie étudie :', a: 'Les animaux', b: 'Les plantes', c: 'Les sociétés humaines', d: 'Les minéraux', correct: 'c' },
    ]}
  },
  // Géographie
  {
    title: 'Géographie humaine et économique',
    slug: 'geographie-humaine-economique',
    description: 'Géographie des populations, des activités économiques et de l\'aménagement de l\'espace.',
    level: 'intermediate', category: 'Géographie',
    lessons: [
      { title: 'Population et démographie', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Croissance démographique, migrations.', dur: 12, pos: 0, free: 1 },
      { title: 'Activités économiques', type: 'text', content_url: 'Secteurs économiques :\n- Primaire (agriculture, mines)\n- Secondaire (industrie)\n- Tertiaire (services)\n- Quaternaire (information)', desc: 'Les secteurs d\'activité.', dur: 10, pos: 1, free: 0 },
      { title: 'Aménagement du territoire', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Organisation de l\'espace.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Géographie', passing: 70, questions: [
      { q: 'Le secteur tertiaire concerne :', a: 'L\'agriculture', b: 'L\'industrie', c: 'Les services', d: 'Les mines', correct: 'c' },
    ]}
  },
  // Histoire
  {
    title: 'Histoire contemporaine',
    slug: 'histoire-contemporaine',
    description: 'L\'histoire du XXe et XXIe siècle : guerres mondiales, décolonisation, guerre froide et monde actuel.',
    level: 'intermediate', category: 'Histoire',
    lessons: [
      { title: 'Première Guerre mondiale', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Causes et conséquences de 1914-1918.', dur: 14, pos: 0, free: 1 },
      { title: 'Seconde Guerre mondiale', type: 'text', content_url: '1939-1945 :\n- Montée des fascismes\n- Shoah\n- Résistances\n- Libération\n- Création de l\'ONU', desc: 'La Seconde Guerre mondiale.', dur: 12, pos: 1, free: 0 },
      { title: 'Décolonisation et guerre froide', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Indépendances et blocs Est-Ouest.', dur: 14, pos: 2, free: 0 },
      { title: 'Monde contemporain', type: 'text', content_url: 'Depuis 1991 :\n- Mondialisation\n- Révolutions numériques\n- Terrorisme\n- Changement climatique\n- Montée des puissances émergentes', desc: 'Le monde actuel.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Histoire', passing: 70, questions: [
      { q: 'La Première Guerre mondiale a duré de :', a: '1914 à 1918', b: '1939 à 1945', c: '1918 à 1939', d: '1900 à 1914', correct: 'a' },
    ]}
  },
  // Architecture d'intérieur
  {
    title: 'Architecture d\'intérieur',
    slug: 'architecture-interieur',
    description: 'Principes de l\'architecture d\'intérieur : espaces, matériaux, couleurs, mobilier et décoration.',
    level: 'intermediate', category: 'Architecture d\'intérieur',
    lessons: [
      { title: 'Espaces et circulation', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Organiser les espaces.', dur: 12, pos: 0, free: 1 },
      { title: 'Matériaux et textures', type: 'text', content_url: 'Matériaux courants :\n- Bois\n- Pierre\n- Métal\n- Verre\n- Tissu\n- Béton', desc: 'Choisir les matériaux.', dur: 10, pos: 1, free: 0 },
      { title: 'Couleurs et lumière', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Ambiance et éclairage.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Architecture', passing: 70, questions: [
      { q: 'L\'éclairage naturel est :', a: 'Inutile', b: 'Essentiel pour le bien-être', c: 'Trop cher', d: 'Optionnel', correct: 'b' },
    ]}
  },
  // Programmation (formations supplémentaires)
  {
    title: 'Python - Programmation pour débutants',
    slug: 'python-programmation-debutants',
    description: 'Apprenez Python : syntaxe, variables, boucles, fonctions et projets pratiques pour débutants.',
    level: 'beginner', category: 'Programmation',
    lessons: [
      { title: 'Installation et premier programme', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Installer Python et écrire Hello World.', dur: 10, pos: 0, free: 1 },
      { title: 'Variables et types', type: 'text', content_url: 'Types Python :\n- int (entier)\n- float (décimal)\n- str (chaîne)\n- bool (booléen)\n- list (liste)\n- dict (dictionnaire)', desc: 'Les types de données.', dur: 10, pos: 1, free: 0 },
      { title: 'Boucles et conditions', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'if, for, while.', dur: 12, pos: 2, free: 0 },
      { title: 'Fonctions', type: 'text', content_url: 'def ma_fonction(param):\n    return param * 2\n\nprint(ma_fonction(5))  # 10', desc: 'Créer des fonctions.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Python', passing: 70, questions: [
      { q: 'Comment afficher du texte en Python ?', a: 'echo()', b: 'print()', c: 'console.log()', d: 'printf()', correct: 'b' },
      { q: 'Quel symbole pour les commentaires ?', a: '//', b: '/*', c: '#', d: '--', correct: 'c' },
    ]}
  },
  {
    title: 'Développement Web (HTML, CSS, JS)',
    slug: 'developpement-web-html-css-js',
    description: 'Créez des sites web avec HTML, CSS et JavaScript : de la structure à l\'interactivité.',
    level: 'beginner', category: 'Programmation',
    lessons: [
      { title: 'HTML - Structure', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Balises HTML essentielles.', dur: 12, pos: 0, free: 1 },
      { title: 'CSS - Mise en forme', type: 'text', content_url: 'CSS essentiel :\nselector {\n  property: value;\n}\n\nExemples :\ncolor, font-size, margin, padding, background, display: flex', desc: 'Styliser avec CSS.', dur: 10, pos: 1, free: 0 },
      { title: 'JavaScript - Interactivité', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Ajouter de l\'interactivité.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Web', passing: 70, questions: [
      { q: 'HTML sert à :', a: 'Styliser', b: 'Structurer le contenu', c: 'Programmer', d: 'Stocker', correct: 'b' },
    ]}
  },
  // Art médical légal
  {
    title: 'Art médical légal',
    slug: 'art-medical-legal',
    description: 'Introduction au droit médical et à la médecine légale : responsabilité médicale, expertise et déontologie.',
    level: 'advanced', category: 'Médecine légale',
    lessons: [
      { title: 'Droit médical - Principes', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Cadre juridique de la médecine.', dur: 14, pos: 0, free: 1 },
      { title: 'Responsabilité médicale', type: 'text', content_url: 'Types de responsabilité :\n- Civile (réparation du préjudice)\n- Pénale (faute pénale)\n- Disciplinaire (ordre professionnel)\n- Administrative (hôpital public)', desc: 'Responsabilités du médecin.', dur: 12, pos: 1, free: 0 },
      { title: 'Expertise médicale', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Rôle de l\'expert médical.', dur: 12, pos: 2, free: 0 },
      { title: 'Déontologie médicale', type: 'text', content_url: 'Principes déontologiques :\n- Secret professionnel\n- Consentement éclairé\n- Non-malfaisance\n- Bienfaisance\n- Justice', desc: 'Code de déontologie.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Médecine légale', passing: 70, questions: [
      { q: 'Le secret médical est :', a: 'Optionnel', b: 'Obligatoire', c: 'Public', d: 'Temporaire', correct: 'b' },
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

const total = db.prepare('SELECT COUNT(*) AS c FROM courses').get().c;
const cats = db.prepare('SELECT DISTINCT category FROM courses ORDER BY category').all().map(r => r.category);
console.log(`Seed terminé. ${added} nouvelle(s) formation(s) ajoutée(s).`);
console.log(`Total formations : ${total}`);
console.log(`Catégories : ${cats.join(', ')}`);
process.exit(0);
