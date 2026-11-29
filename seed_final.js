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
  // Power BI
  {
    title: 'Power BI - Analyse et visualisation de données',
    slug: 'power-bi-analyse-visualisation',
    description: 'Maîtrisez Power BI : connexion aux données, transformation, modélisation, visualisations et tableaux de bord interactifs.',
    level: 'intermediate', category: 'Business Intelligence',
    lessons: [
      { title: 'Introduction à Power BI', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Vue d\'ensemble de Power BI Desktop et Service.', dur: 12, pos: 0, free: 1 },
      { title: 'Power Query - Transformation des données', type: 'text', content_url: 'Power Query permet de :\n- Se connecter à des sources multiples\n- Nettoyer et transformer les données\n- Fusionner des requêtes\n- Créer des colonnes personnalisées', desc: 'ETL avec Power Query.', dur: 14, pos: 1, free: 0 },
      { title: 'Modélisation et relations', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Créer des relations entre tables.', dur: 12, pos: 2, free: 0 },
      { title: 'DAX - Formules et mesures', type: 'text', content_url: 'DAX (Data Analysis Expressions) :\n- SUM, AVERAGE, COUNT\n- CALCULATE, FILTER\n- Time intelligence (YTD, MTD)\n- Mesures calculées', desc: 'Formules DAX.', dur: 15, pos: 3, free: 0 },
      { title: 'Visualisations et tableaux de bord', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Créer des rapports interactifs.', dur: 12, pos: 4, free: 0 },
    ],
    quiz: { title: 'Quiz - Power BI', passing: 70, questions: [
      { q: 'Power BI est un outil de :', a: 'Base de données', b: 'Visualisation et analyse', c: 'Programmation', d: 'Réseau', correct: 'b' },
      { q: 'DAX signifie :', a: 'Data Analysis Expressions', b: 'Data Access Extension', c: 'Database Analytics X', d: 'Digital Analytics X', correct: 'a' },
    ]}
  },
  // Microsoft Copilot
  {
    title: 'Microsoft Copilot - IA pour la productivité',
    slug: 'microsoft-copilot-ia-productivite',
    description: 'Découvrez Microsoft Copilot : assistant IA intégré à Windows, Office 365, Edge et Teams pour booster votre productivité.',
    level: 'beginner', category: 'Intelligence Artificielle',
    lessons: [
      { title: 'Qu\'est-ce que Microsoft Copilot ?', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Présentation de Copilot.', dur: 10, pos: 0, free: 1 },
      { title: 'Copilot dans Windows et Edge', type: 'text', content_url: 'Fonctionnalités :\n- Recherche intelligente\n- Génération de texte\n- Résumé de pages web\n- Création d\'images (DALL-E)\n- Assistance système', desc: 'Utiliser Copilot au quotidien.', dur: 10, pos: 1, free: 0 },
      { title: 'Copilot dans Office 365', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Word, Excel, PowerPoint, Outlook avec Copilot.', dur: 14, pos: 2, free: 0 },
      { title: 'Copilot dans Teams', type: 'text', content_url: 'Fonctionnalités Teams :\n- Résumé de réunions\n- Génération de notes\n- Assistance dans les chats\n- Création de présentations', desc: 'Copilot pour la collaboration.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Copilot', passing: 70, questions: [
      { q: 'Microsoft Copilot est basé sur :', a: 'GPT-4', b: 'Bard', c: 'Claude', d: 'Gemini', correct: 'a' },
      { q: 'Copilot peut générer :', a: 'Du texte uniquement', b: 'Du texte, des images et du code', c: 'Des vidéos uniquement', d: 'Des sons uniquement', correct: 'b' },
    ]}
  },
  // Logique de programmation
  {
    title: 'Logique de programmation',
    slug: 'logique-programmation',
    description: 'Apprenez les fondamentaux de la logique de programmation : algorithmes, conditions, boucles et résolution de problèmes.',
    level: 'beginner', category: 'Programmation',
    lessons: [
      { title: 'Qu\'est-ce qu\'un algorithme ?', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Définition et exemples.', dur: 10, pos: 0, free: 1 },
      { title: 'Variables et types de données', type: 'text', content_url: 'Types de données :\n- Entiers (int)\n- Décimaux (float)\n- Chaînes (string)\n- Booléens (true/false)\n- Tableaux (array)', desc: 'Les données en programmation.', dur: 10, pos: 1, free: 0 },
      { title: 'Conditions (if/else)', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Structures conditionnelles.', dur: 12, pos: 2, free: 0 },
      { title: 'Boucles (for/while)', type: 'text', content_url: 'Boucles :\n- for (i de 1 à 10)\n- while (condition)\n- do...while\n\nExemple : somme des 10 premiers nombres.', desc: 'Répéter des instructions.', dur: 10, pos: 3, free: 0 },
      { title: 'Fonctions et procédures', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Modulariser le code.', dur: 12, pos: 4, free: 0 },
    ],
    quiz: { title: 'Quiz - Logique', passing: 70, questions: [
      { q: 'Un algorithme est :', a: 'Un langage de programmation', b: 'Une suite d\'instructions', c: 'Un ordinateur', d: 'Un logiciel', correct: 'b' },
      { q: 'La boucle "while" s\'exécute :', a: 'Un nombre fixe de fois', b: 'Tant qu\'une condition est vraie', c: 'Une seule fois', d: 'Jamais', correct: 'b' },
    ]}
  },
  // Test de logiciel
  {
    title: 'Test de logiciel et assurance qualité',
    slug: 'test-logiciel-assurance-qualite',
    description: 'Méthodes et outils de test logiciel : tests unitaires, fonctionnels, automatisés et gestion de la qualité.',
    level: 'intermediate', category: 'Développement logiciel',
    lessons: [
      { title: 'Introduction au test logiciel', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Pourquoi tester ?', dur: 10, pos: 0, free: 1 },
      { title: 'Types de tests', type: 'text', content_url: 'Types de tests :\n- Unitaires (fonctions)\n- Intégration (modules)\n- Fonctionnels (scénarios)\n- Performance (charge)\n- Sécurité (vulnérabilités)', desc: 'Les différents types de tests.', dur: 12, pos: 1, free: 0 },
      { title: 'Tests automatisés', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Selenium, Jest, Cypress.', dur: 14, pos: 2, free: 0 },
      { title: 'Cycle de vie des bugs', type: 'text', content_url: 'Cycle de vie :\n1. Nouveau\n2. Assigné\n3. En cours\n4. Résolu\n5. Vérifié\n6. Fermé', desc: 'Gérer les bugs.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Test logiciel', passing: 70, questions: [
      { q: 'Un test unitaire teste :', a: 'L\'application complète', b: 'Une fonction ou méthode', c: 'L\'interface utilisateur', d: 'La base de données', correct: 'b' },
    ]}
  },
  // Développement back-end
  {
    title: 'Développement Back-end avec Node.js',
    slug: 'developpement-backend-nodejs',
    description: 'Créez des APIs et serveurs back-end avec Node.js, Express, bases de données et authentification.',
    level: 'intermediate', category: 'Développement logiciel',
    lessons: [
      { title: 'Introduction à Node.js', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Node.js et le runtime JavaScript.', dur: 12, pos: 0, free: 1 },
      { title: 'Créer une API REST', type: 'text', content_url: 'REST API avec Express :\n- GET (lire)\n- POST (créer)\n- PUT (modifier)\n- DELETE (supprimer)\n\nRoutes : /api/users, /api/users/:id', desc: 'Construire une API REST.', dur: 14, pos: 1, free: 0 },
      { title: 'Base de données et ORM', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Sequelize, Prisma, Mongoose.', dur: 12, pos: 2, free: 0 },
      { title: 'Authentification JWT', type: 'text', content_url: 'JSON Web Token :\n- Header (algorithme)\n- Payload (données)\n- Signature (vérification)\n\nMiddleware d\'authentification.', desc: 'Sécuriser l\'API.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Back-end', passing: 70, questions: [
      { q: 'REST signifie :', a: 'Representational State Transfer', b: 'Remote Execution Service Transfer', c: 'Rapid Enterprise Service Technology', d: 'Relational State Table', correct: 'a' },
    ]}
  },
  // Sécurité d'informations
  {
    title: 'Sécurité de l\'information et cybersécurité',
    slug: 'securite-information-cybersecurite',
    description: 'Fondamentaux de la cybersécurité : menaces, vulnérabilités, protection des données et bonnes pratiques.',
    level: 'intermediate', category: 'Cybersécurité',
    lessons: [
      { title: 'Menaces et attaques', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Phishing, malware, ransomware.', dur: 12, pos: 0, free: 1 },
      { title: 'Cryptographie', type: 'text', content_url: 'Concepts cryptographiques :\n- Chiffrement symétrique (AES)\n- Chiffrement asymétrique (RSA)\n- Hachage (SHA-256)\n- Signatures numériques', desc: 'Protéger les données.', dur: 14, pos: 1, free: 0 },
      { title: 'Sécurité réseau', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Firewalls, VPN, IDS/IPS.', dur: 12, pos: 2, free: 0 },
      { title: 'Gestion des incidents', type: 'text', content_url: 'Plan de réponse :\n1. Détection\n2. Analyse\n3. Confinement\n4. Éradication\n5. Récupération\n6. Leçons apprises', desc: 'Répondre aux incidents.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Cybersécurité', passing: 70, questions: [
      { q: 'Le phishing est :', a: 'Un virus', b: 'Une technique d\'ingénierie sociale', c: 'Un firewall', d: 'Un antivirus', correct: 'b' },
      { q: 'AES est un algorithme de :', a: 'Hachage', b: 'Chiffrement symétrique', c: 'Signature', d: 'Compression', correct: 'b' },
    ]}
  },
  // IA et Science des données
  {
    title: 'Intelligence Artificielle et Science des données',
    slug: 'ia-science-donnees',
    description: 'Combinez IA et data science : analyse de données, machine learning, visualisation et déploiement de modèles.',
    level: 'intermediate', category: 'Intelligence Artificielle',
    lessons: [
      { title: 'Science des données - Introduction', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Le cycle de vie des données.', dur: 12, pos: 0, free: 1 },
      { title: 'Analyse exploratoire des données', type: 'text', content_url: 'EDA (Exploratory Data Analysis) :\n- Statistiques descriptives\n- Visualisations (histogrammes, boxplots)\n- Corrélations\n- Valeurs manquantes', desc: 'Explorer les données.', dur: 14, pos: 1, free: 0 },
      { title: 'Machine Learning appliqué', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Modèles supervisés et non supervisés.', dur: 14, pos: 2, free: 0 },
      { title: 'Python pour la data science', type: 'text', content_url: 'Bibliothèques Python :\n- Pandas (manipulation)\n- NumPy (calcul)\n- Matplotlib/Seaborn (visualisation)\n- Scikit-learn (ML)\n- Jupyter Notebook', desc: 'Outils de data science.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Data Science', passing: 70, questions: [
      { q: 'Pandas est une bibliothèque pour :', a: 'Le web', b: 'La manipulation de données', c: 'Le réseau', d: 'Les images', correct: 'b' },
    ]}
  },
  // Marketing digital
  {
    title: 'Marketing digital et réseaux sociaux',
    slug: 'marketing-digital-reseaux-sociaux',
    description: 'Stratégies de marketing digital : SEO, SEM, réseaux sociaux, email marketing, content marketing et analytics.',
    level: 'beginner', category: 'Marketing',
    lessons: [
      { title: 'Introduction au marketing digital', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Vue d\'ensemble du marketing digital.', dur: 10, pos: 0, free: 1 },
      { title: 'SEO et référencement', type: 'text', content_url: 'SEO (Search Engine Optimization) :\n- Mots-clés\n- Contenu de qualité\n- Backlinks\n- Expérience utilisateur\n- Vitesse du site', desc: 'Optimiser pour les moteurs de recherche.', dur: 12, pos: 1, free: 0 },
      { title: 'Réseaux sociaux', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Stratégie sur Facebook, Instagram, LinkedIn, TikTok.', dur: 14, pos: 2, free: 0 },
      { title: 'Email marketing et analytics', type: 'text', content_url: 'Email marketing :\n- Listes de diffusion\n- Segmentation\n- Automatisation\n- Taux d\'ouverture\n\nAnalytics :\n- Google Analytics\n- KPI et métriques', desc: 'Email et mesure.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Marketing digital', passing: 70, questions: [
      { q: 'SEO signifie :', a: 'Social Engine Optimization', b: 'Search Engine Optimization', c: 'Sales Engine Operation', d: 'Site Engine Optimization', correct: 'b' },
    ]}
  },
  // Langues - Arabe
  {
    title: 'Arabe - Initiation',
    slug: 'arabe-initiation',
    description: 'Apprenez l\'arabe de base : alphabet, prononciation, salutations, vocabulaire quotidien et grammaire essentielle.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'L\'alphabet arabe', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Les 28 lettres de l\'alphabet.', dur: 14, pos: 0, free: 1 },
      { title: 'Salutations et présentations', type: 'text', content_url: 'Expressions de base :\n- مرحبا (Marhaba) - Bonjour\n- شكرا (Shukran) - Merci\n- نعم / لا (Naam / La) - Oui / Non\n- اسمي... (Ismi...) - Je m\'appelle...', desc: 'Premières expressions.', dur: 10, pos: 1, free: 0 },
      { title: 'Vocabulaire quotidien', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Famille, nourriture, nombres.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Arabe', passing: 60, questions: [
      { q: 'Comment dit-on "Merci" en arabe ?', a: 'Marhaba', b: 'Shukran', c: 'Naam', d: 'La', correct: 'b' },
    ]}
  },
  // Langues - Chinois
  {
    title: 'Chinois mandarin - Initiation',
    slug: 'chinois-mandarin-initiation',
    description: 'Découvrez le chinois mandarin : pinyin, tons, caractères de base et expressions courantes.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'Le pinyin et les tons', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Les 4 tons du mandarin.', dur: 14, pos: 0, free: 1 },
      { title: 'Salutations de base', type: 'text', content_url: 'Expressions essentielles :\n- 你好 (Nǐ hǎo) - Bonjour\n- 谢谢 (Xièxiè) - Merci\n- 是 / 不是 (Shì / Bù shì) - Oui / Non\n- 我叫... (Wǒ jiào...) - Je m\'appelle...', desc: 'Premières expressions.', dur: 10, pos: 1, free: 0 },
      { title: 'Nombres et présentations', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Compter et se présenter.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Chinois', passing: 60, questions: [
      { q: 'Comment dit-on "Bonjour" en chinois ?', a: 'Xièxiè', b: 'Nǐ hǎo', c: 'Shì', d: 'Bù', correct: 'b' },
    ]}
  },
  // Langues - Anglais (général)
  {
    title: 'Anglais général - Tous niveaux',
    slug: 'anglais-general',
    description: 'Améliorez votre anglais général : grammaire, vocabulaire, compréhension et expression orale et écrite.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'Grammaire de base', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Temps, articles, prépositions.', dur: 12, pos: 0, free: 1 },
      { title: 'Vocabulaire essentiel', type: 'text', content_url: 'Mots courants :\n- Hello / Hi (Bonjour)\n- Thank you (Merci)\n- Please (S\'il vous plaît)\n- Yes / No (Oui / Non)\n- Excuse me (Excusez-moi)', desc: 'Vocabulaire de base.', dur: 10, pos: 1, free: 0 },
      { title: 'Compréhension orale', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Exercices d\'écoute.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Anglais général', passing: 70, questions: [
      { q: 'Comment dit-on "Merci" en anglais ?', a: 'Hello', b: 'Please', c: 'Thank you', d: 'Sorry', correct: 'c' },
    ]}
  },
  // Langues - Italien
  {
    title: 'Italien - Initiation',
    slug: 'italien-initiation',
    description: 'Apprenez l\'italien de base : prononciation, salutations, vocabulaire quotidien et grammaire.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'Prononciation et alphabet', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'L\'alphabet italien et la prononciation.', dur: 12, pos: 0, free: 1 },
      { title: 'Salutations', type: 'text', content_url: 'Expressions :\n- Ciao (Salut)\n- Buongiorno (Bonjour)\n- Grazie (Merci)\n- Prego (De rien)\n- Sì / No (Oui / Non)', desc: 'Salutations italiennes.', dur: 10, pos: 1, free: 0 },
      { title: 'Vocabulaire de base', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Famille, nourriture, nombres.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Italien', passing: 60, questions: [
      { q: 'Comment dit-on "Merci" en italien ?', a: 'Ciao', b: 'Grazie', c: 'Prego', d: 'Buongiorno', correct: 'b' },
    ]}
  },
  // Langues - Français (FLE)
  {
    title: 'Français Langue Étrangère (FLE)',
    slug: 'francais-langue-etrangere',
    description: 'Apprenez le français : grammaire, vocabulaire, compréhension et expression pour non-francophones.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'Premiers pas en français', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Salutations et présentations.', dur: 12, pos: 0, free: 1 },
      { title: 'Grammaire de base', type: 'text', content_url: 'Grammaire essentielle :\n- Articles (le, la, les, un, une)\n- Verbes (être, avoir, aller)\n- Pronoms personnels\n- Nombres', desc: 'Bases grammaticales.', dur: 12, pos: 1, free: 0 },
      { title: 'Vocabulaire quotidien', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Vie quotidienne et expressions.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - FLE', passing: 60, questions: [
      { q: 'Comment dit-on "Bonjour" en français ?', a: 'Hello', b: 'Hola', c: 'Bonjour', d: 'Ciao', correct: 'c' },
    ]}
  },
  // Langues - Portugais
  {
    title: 'Portugais - Initiation',
    slug: 'portugais-initiation',
    description: 'Découvrez le portugais : prononciation, salutations, vocabulaire et grammaire de base.',
    level: 'beginner', category: 'Langues étrangères',
    lessons: [
      { title: 'Prononciation et alphabet', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'L\'alphabet portugais.', dur: 12, pos: 0, free: 1 },
      { title: 'Salutations', type: 'text', content_url: 'Expressions :\n- Olá (Bonjour)\n- Obrigado/a (Merci)\n- Sim / Não (Oui / Non)\n- Meu nome é... (Je m\'appelle...)', desc: 'Salutations en portugais.', dur: 10, pos: 1, free: 0 },
      { title: 'Vocabulaire de base', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Mots essentiels.', dur: 12, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Portugais', passing: 60, questions: [
      { q: 'Comment dit-on "Merci" en portugais ?', a: 'Olá', b: 'Obrigado', c: 'Sim', d: 'Não', correct: 'b' },
    ]}
  },
  // Gestion de projet (avancé)
  {
    title: 'Gestion de projet avancée - Méthodes Agile et Scrum',
    slug: 'gestion-projet-agile-scrum',
    description: 'Maîtrisez les méthodes agiles : Scrum, Kanban, SAFe et outils de gestion de projet moderne.',
    level: 'advanced', category: 'Management',
    lessons: [
      { title: 'Méthodes traditionnelles vs Agiles', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Waterfall vs Agile.', dur: 12, pos: 0, free: 1 },
      { title: 'Scrum en détail', type: 'text', content_url: 'Framework Scrum :\n- Rôles : Product Owner, Scrum Master, Dev Team\n- Cérémonies : Sprint Planning, Daily, Review, Retro\n- Artefacts : Product Backlog, Sprint Backlog, Increment', desc: 'Scrum complet.', dur: 14, pos: 1, free: 0 },
      { title: 'Kanban', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Tableau Kanban et flux continu.', dur: 10, pos: 2, free: 0 },
      { title: 'Outils de gestion de projet', type: 'text', content_url: 'Outils courants :\n- Jira\n- Trello\n- Asana\n- Monday.com\n- MS Project', desc: 'Choisir son outil.', dur: 10, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Agile', passing: 70, questions: [
      { q: 'Un sprint dure généralement :', a: '1 jour', b: '1 à 4 semaines', c: '6 mois', d: '1 an', correct: 'b' },
      { q: 'Le Product Owner est responsable de :', a: 'L\'équipe technique', b: 'Le backlog produit', c: 'La facilitation', d: 'Le déploiement', correct: 'b' },
    ]}
  },
  // Administration des affaires
  {
    title: 'Administration des affaires',
    slug: 'administration-affaires',
    description: 'Fondamentaux de l\'administration : gestion, organisation, stratégie et opérations d\'une entreprise.',
    level: 'intermediate', category: 'Management',
    lessons: [
      { title: 'Fonctions de l\'entreprise', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Production, marketing, finance, RH.', dur: 12, pos: 0, free: 1 },
      { title: 'Organisation et structure', type: 'text', content_url: 'Structures organisationnelles :\n- Fonctionnelle\n- Divisionnelle\n- Matricielle\n- Par projet', desc: 'Organiser l\'entreprise.', dur: 10, pos: 1, free: 0 },
      { title: 'Stratégie d\'entreprise', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Analyse SWOT, Porter, BCG.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Administration', passing: 70, questions: [
      { q: 'L\'analyse SWOT évalue :', a: 'Les finances uniquement', b: 'Forces, Faiblesses, Opportunités, Menaces', c: 'Les concurrents', d: 'Le marché', correct: 'b' },
    ]}
  },
  // Investissements
  {
    title: 'Investissements et marchés financiers',
    slug: 'investissements-marches-financiers',
    description: 'Apprenez à investir : actions, obligations, immobilier, fonds et stratégies d\'investissement.',
    level: 'intermediate', category: 'Finance',
    lessons: [
      { title: 'Types d\'investissements', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Actions, obligations, immobilier, or.', dur: 12, pos: 0, free: 1 },
      { title: 'Marchés financiers', type: 'text', content_url: 'Marchés :\n- Marché primaire (émission)\n- Marché secondaire (revente)\n- Bourse\n- OTC (de gré à gré)', desc: 'Fonctionnement des marchés.', dur: 10, pos: 1, free: 0 },
      { title: 'Stratégies d\'investissement', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Value investing, growth, dividendes.', dur: 14, pos: 2, free: 0 },
      { title: 'Gestion de portefeuille', type: 'text', content_url: 'Principes :\n- Diversification\n- Allocation d\'actifs\n- Rééquilibrage\n- Gestion du risque', desc: 'Gérer son portefeuille.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Investissements', passing: 70, questions: [
      { q: 'La diversification permet de :', a: 'Augmenter les rendements', b: 'Réduire le risque', c: 'Éliminer le risque', d: 'Garantir les profits', correct: 'b' },
    ]}
  },
  // Économie
  {
    title: 'Économie générale',
    slug: 'economie-generale',
    description: 'Principes d\'économie : microéconomie, macroéconomie, marchés, inflation, chômage et politiques économiques.',
    level: 'intermediate', category: 'Économie',
    lessons: [
      { title: 'Microéconomie - Offre et demande', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Mécanisme des prix.', dur: 12, pos: 0, free: 1 },
      { title: 'Macroéconomie - PIB et croissance', type: 'text', content_url: 'Indicateurs macroéconomiques :\n- PIB (Produit Intérieur Brut)\n- Taux de croissance\n- Inflation\n- Chômage\n- Balance commerciale', desc: 'Indicateurs clés.', dur: 12, pos: 1, free: 0 },
      { title: 'Politiques économiques', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Monétaire et budgétaire.', dur: 14, pos: 2, free: 0 },
    ],
    quiz: { title: 'Quiz - Économie', passing: 70, questions: [
      { q: 'Le PIB mesure :', a: 'La richesse d\'un pays', b: 'La production de biens et services', c: 'Les exportations', d: 'Les importations', correct: 'b' },
    ]}
  },
  // Direction financière
  {
    title: 'Direction financière et contrôle de gestion',
    slug: 'direction-financiere-controle-gestion',
    description: 'Pilotage financier : budget, trésorerie, reporting, contrôle de gestion et prise de décision.',
    level: 'advanced', category: 'Finance',
    lessons: [
      { title: 'Budget et planification', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Élaborer un budget.', dur: 14, pos: 0, free: 1 },
      { title: 'Gestion de la trésorerie', type: 'text', content_url: 'Trésorerie :\n- Prévision de cash-flow\n- Gestion des créances\n- Négociation avec les banques\n- Placements court terme', desc: 'Gérer la trésorerie.', dur: 12, pos: 1, free: 0 },
      { title: 'Reporting et tableaux de bord', type: 'video', content_url: 'https://www.youtube.com/watch?v=Qq6xQqQqQqQ', desc: 'Reporting financier.', dur: 12, pos: 2, free: 0 },
      { title: 'Prise de décision financière', type: 'text', content_url: 'Décisions clés :\n- Investissement (VAN, TRI)\n- Financement (dette vs fonds propres)\n- Dividendes\n- Structure du capital', desc: 'Décider en finance.', dur: 12, pos: 3, free: 0 },
    ],
    quiz: { title: 'Quiz - Direction financière', passing: 70, questions: [
      { q: 'La VAN (Valeur Actuelle Nette) sert à :', a: 'Calculer les impôts', b: 'Évaluer un investissement', c: 'Payer les salaires', d: 'Gérer le stock', correct: 'b' },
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
console.log(`Seed final terminé. ${added} nouvelle(s) formation(s) ajoutée(s).`);
console.log(`Total formations : ${total}`);
console.log(`Catégories (${cats.length}) : ${cats.join(', ')}`);
process.exit(0);
