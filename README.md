# Aladé Mastery - Plateforme de formation en ligne payante

Application web complète de formation en ligne payante avec plusieurs formations, vidéos, documents, quiz et certificats.

## Design

Le design utilise un thème **orange et noir** professionnel et sobre :
- Fond sombre (#0a0a0a) avec cartes (#1a1a1a)
- Accent orange (#ff6b00) pour les boutons et liens
- Typographie en majuscules pour les labels
- Effets de hover et transitions fluides
- Scrollbar personnalisée

## Stack technique

- Node.js + Express
- EJS (templates)
- SQLite (better-sqlite3)
- Sessions (store SQLite personnalisé)
- Multer (upload de fichiers)
- PDFKit (certificats PDF)
- Stripe (paiements, optionnel - mode démo par défaut)

## Installation

### Prérequis
- Node.js 18+ (https://nodejs.org)
- npm

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp .env.example .env
# Éditer .env (SESSION_SECRET, etc.)

# 3. (Optionnel) Ajouter des données de démo
npm run seed

# 4. Lancer l'application
npm start
```

L'application est accessible sur http://localhost:3000

### Scripts disponibles

- `npm start` : lance le serveur
- `npm run dev` : lance avec rechargement automatique (--watch)
- `npm run seed` : ajoute un compte admin et une formation de démo

## Comptes par défaut

- **Admin** : admin@skillup-progression.com / admin123

## Formations disponibles (50+)

L'application inclut des formations dans les catégories suivantes, du niveau débutant à avancé :
- **Informatique** : Word, Excel, PowerPoint, Réseaux et sécurité
- **Programmation** : JavaScript, Python, Développement Web, Algorithmes
- **Base de données** : SQL, MongoDB, Administration
- **Intelligence Artificielle** : Introduction, Deep Learning
- **Art et Design** : Design graphique, Photoshop
- **Communication** : Communication professionnelle, Communication de crise
- **Langues étrangères** : Anglais des affaires, Espagnol, Anglais de l'administration
- **Finance** : Finance personnelle, Analyse financière
- **Comptabilité** : Comptabilité générale, Contrôle de gestion
- **Banque** : Services bancaires, Microfinance, Risques bancaires
- **Assurance** : Produits d'assurance, Actuariat
- **Civilisation** : Américaine, Africaine, Britannique
- **Entrepreneuriat** : Création d'entreprise, Levée de fonds
- **Marketing** : Marketing digital, Marketing stratégique
- **Management** : Gestion de projet, Leadership, Management des organisations
- **Éducation de base** : Pédagogie, Alphabétisation
- **Ressources Humaines** : Recrutement, Droit du travail
- **Et plus** : Métrologie, Génie écologique, Anthropologie, Géographie, Histoire, Architecture d'intérieur, Médecine légale

Toutes les formations sont à **3 030 FCFA**.

## Nouvelles formations ajoutées (dernière mise à jour)

Formations supplémentaires dans les catégories suivantes :
- **Business Intelligence** : Power BI
- **Intelligence Artificielle** : Microsoft Copilot, IA et Science des données
- **Programmation** : Logique de programmation, Développement Back-end, Test de logiciel
- **Cybersécurité** : Sécurité de l'information
- **Marketing** : Marketing digital et réseaux sociaux
- **Langues étrangères** : Arabe, Chinois, Anglais, Italien, Français (FLE), Portugais
- **Management** : Gestion de projet avancée (Agile/Scrum), Administration des affaires
- **Finance** : Investissements, Économie, Direction financière
- **Ressources Humaines** : Recrutement, Droit du travail

Toutes les formations sont à **3 030 FCFA**.

## Fonctionnalités

### Étudiants
- Inscription / connexion
- Parcourir et rechercher des formations
- Acheter une formation (paiement démo ou Stripe)
- Suivre les leçons (vidéos, documents, texte)
- Marquer les leçons comme terminées
- Passer des quiz (score minimum configurable)
- Obtenir un certificat PDF à la fin d'une formation
- Profil personnel (formations, certificats, paiements)

### Administrateurs
- Tableau de bord (statistiques)
- Gestion des formations (CRUD)
- Gestion des leçons (vidéo, document, texte, upload)
- Gestion des quiz et questions
- Gestion des utilisateurs et rôles
- Consultation des paiements

## Paiements

Par défaut, l'application fonctionne en **mode démonstration** : le paiement est simulé (aucune carte requise).

Pour activer Stripe :
1. Créez un compte Stripe et récupérez vos clés API.
2. Ajoutez dans `.env` :
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
3. Redémarrez l'application.

## Structure du projet

```
├── server.js              # Point d'entrée
├── config/
│   ├── database.js        # Schéma SQLite
│   └── sessionStore.js    # Store de sessions
├── middleware/
│   └── auth.js            # Authentification / autorisation
├── routes/                # Routes Express
├── views/                 # Templates EJS
├── public/                # Fichiers statiques (CSS, JS, uploads)
├── seed.js                # Données de démo
└── data/                  # Base de données SQLite (générée)
```

## Sécurité

- Mots de passe hashés avec bcrypt
- Sessions stockées en base de données
- Routes admin protégées par middleware
- Validation basique des entrées

## PWA (Progressive Web App)

L'application est une **PWA installable** sur Windows, Android et iOS directement depuis le navigateur.

- **Manifest** : `/manifest.json`
- **Service Worker** : `/sw.js` (cache offline, network-first)
- **Icônes** : `public/icons/` (192x192 et 512x512)

### Installation sur les appareils
- **Windows** : Ouvrez l'app dans Edge/Chrome → icône d'installation dans la barre d'adresse.
- **Android** : Ouvrez l'app dans Chrome → "Ajouter à l'écran d'accueil".
- **iOS** : Ouvrez l'app dans Safari → Partager → "Sur l'écran d'accueil".

### Publication sur les stores
Consultez `PUBLISHING.md` pour les instructions détaillées de publication sur :
- Microsoft Store (via PWABuilder)
- Google Play Store (via Trusted Web Activity ou Capacitor)
- Apple App Store (via Capacitor ou PWABuilder)

### Notes importantes
- En production, l'app **doit être servie en HTTPS** pour que la PWA fonctionne.
- Pour les achats in-app sur les stores, il faut utiliser les systèmes de paiement des stores (Google Play Billing, Apple In-App Purchase) pour être conforme aux règles.
- Capacitor est configuré (`capacitor.config.json`) pour générer des apps natives si nécessaire.

## Licence

MIT
