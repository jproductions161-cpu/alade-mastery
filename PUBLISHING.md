# Publication sur les stores et Windows

Cette application est une **PWA (Progressive Web App)** installable sur Windows, Android et iOS directement depuis le navigateur. Pour la publier sur les stores officiels, voici les étapes.

## 1. Prérequis

- L'application doit être déployée en **HTTPS** (obligatoire pour les PWA en production).
- Un nom de domaine (ex: skillup-progression.com).
- Des icônes de qualité (déjà fournies dans `public/icons/`).

## 2. Windows (Microsoft Store)

### Option A : PWA directe (recommandé)
1. Déployez l'app en HTTPS.
2. Ouvrez Microsoft Edge et installez la PWA (icône dans la barre d'adresse).
3. Pour publier sur le Microsoft Store, utilisez **PWABuilder** :
   - Allez sur https://www.pwabuilder.com
   - Entrez l'URL de votre app.
   - Cliquez sur "Build My PWA" → sélectionnez "Windows".
   - Téléchargez le package `.msix`.
   - Soumettez-le sur le Microsoft Partner Center (https://partner.microsoft.com).

### Option B : Electron (app desktop native)
```bash
npm install electron electron-builder --save-dev
# Configurer electron-builder dans package.json
# Générer l'installateur .exe
npx electron-builder --win
```

## 3. Android (Google Play Store)

### Option A : Trusted Web Activity (TWA) via PWABuilder
1. Allez sur https://www.pwabuilder.com
2. Entrez l'URL de votre app.
3. Cliquez sur "Build My PWA" → sélectionnez "Android".
4. Téléchargez le fichier `.aab` (Android App Bundle).
5. Créez un compte développeur Google Play (25$ unique).
6. Soumettez le `.aab` sur la Google Play Console.

### Option B : Capacitor (app native)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Aladé Mastery" com.skillupprogression.app
npx cap add android
npx cap open android
# Compiler l'APK/AAB depuis Android Studio
```

## 4. iOS (Apple App Store)

### Option A : PWABuilder
1. Allez sur https://www.pwabuilder.com
2. Entrez l'URL de votre app.
3. Cliquez sur "Build My PWA" → sélectionnez "iOS".
4. Téléchargez le projet Xcode.
5. Ouvrez dans Xcode et compilez.

### Option B : Capacitor
```bash
npm install @capacitor/ios
npx cap add ios
npx cap open ios
# Compiler depuis Xcode (nécessite un Mac)
```

## 5. Configuration Capacitor (optionnel)

Un fichier `capacitor.config.json` est fourni. Pour l'utiliser :

```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npx cap add android
npx cap add ios
npx cap sync
```

## 6. Icônes pour les stores

Les icônes actuelles sont dans `public/icons/`. Pour les stores, il faut des icônes de haute qualité :
- **Android** : 512x512 PNG (déjà fourni)
- **iOS** : 1024x1024 PNG (à générer)
- **Windows** : 512x512 PNG (déjà fourni)

Utilisez un outil comme https://realfavicongenerator.net pour générer toutes les tailles.

## 7. Checklist avant publication

- [ ] App déployée en HTTPS
- [ ] Manifest valide (testé sur https://www.pwabuilder.com)
- [ ] Service worker fonctionnel
- [ ] Icônes de toutes les tailles
- [ ] Politique de confidentialité publiée
- [ ] Conditions générales d'utilisation
- [ ] Compte développeur créé (Google Play, Apple, Microsoft)
- [ ] Tests sur appareils réels

## Notes importantes

- **PWA sur iOS** : Safari supporte les PWA mais avec des limitations (pas de notifications push, pas de badge). Pour une expérience complète sur iOS, utilisez Capacitor.
- **PWA sur Android** : Chrome supporte pleinement les PWA avec notifications push.
- **PWA sur Windows** : Edge supporte pleinement les PWA avec intégration au menu Démarrer.
- Les paiements Stripe fonctionnent dans les PWA mais pour les achats in-app sur les stores, il faut utiliser les systèmes de paiement des stores (Google Play Billing, Apple In-App Purchase) pour être conforme aux règles des stores.