# CVGenius AI - Wireframes UI/UX

## 1. Landing Page (Non-authentifiés)

```
┌─────────────────────────────────────────────────────────────┐
│  Logo CVGenius AI        [Login] [Sign Up]                  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  "Créez votre CV en 20 secondes avec l'IA"                  │
│  Sous-titre: "Score ATS + Corrections automatiques"         │
│                                                               │
│                  [Créer un CV Gratuitement]                  │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │   IA     │  │  Export  │  │ Modèles  │  │  Score   │     │
│  │Correction│  │   PDF    │  │ Premium  │  │   ATS    │     │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘     │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│  Pricing:  FREE | PREMIUM [👑]                              │
│  Free: 1 CV/mo, Watermark, IA basique                       │
│  Premium: Illimité, IA avancée, Modèles premium            │
├─────────────────────────────────────────────────────────────┤
│  Footer: Privacy | Terms | Contact | Social Links            │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Authentication Flow

### 2.1 Sign Up Page
```
┌─────────────────────────────────────────┐
│  CVGenius AI - Inscription Gratuite      │
├─────────────────────────────────────────┤
│                                          │
│  Nom Complet:                            │
│  [_________________________]              │
│                                          │
│  Email:                                  │
│  [_________________________]              │
│                                          │
│  Mot de passe:                           │
│  [_________________________]              │
│                                          │
│  Confirmer mot de passe:                 │
│  [_________________________]              │
│                                          │
│  ☐ J'accepte les conditions d'utilisation│
│                                          │
│      [S'inscrire Gratuitement]           │
│                                          │
│  Vous avez un compte? [Se connecter]     │
│                                          │
└─────────────────────────────────────────┘
```

### 2.2 Login Page
```
┌─────────────────────────────────────────┐
│  CVGenius AI - Connexion                 │
├─────────────────────────────────────────┤
│                                          │
│  Email:                                  │
│  [_________________________]              │
│                                          │
│  Mot de passe:                           │
│  [_________________________]              │
│                                          │
│  ☐ Se souvenir de moi   [Mot de passe?]  │
│                                          │
│           [Se connecter]                 │
│                                          │
│  Pas de compte? [S'inscrire]             │
│                                          │
└─────────────────────────────────────────┘
```

---

## 3. Dashboard Principal (Authentifiés)

```
┌────────────────────────────────────────────────────────────┐
│ Logo | 🏠 Dashboard | 📄 Mes CVs | 👤 Profil | 🚪 Logout   │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Bienvenue, [Prénom]! 👋                                    │
│                                                              │
│  Votre plan: FREE                                           │
│  CVs utilisés: 1/1    [Upgrade Premium ⭐]                  │
│                                                              │
├────────────────────────────────────────────────────────────┤
│  Actions rapides:                                            │
│  ┌──────────────────┐  ┌──────────────────┐               │
│  │ ➕ Créer CV      │  │ 📊 Mes analyses  │               │
│  └──────────────────┘  └──────────────────┘               │
│  ┌──────────────────┐  ┌──────────────────┐               │
│  │ 📝 Mes templates │  │ 🎯 Score ATS     │               │
│  └──────────────────┘  └──────────────────┘               │
│                                                              │
├────────────────────────────────────────────────────────────┤
│  Mes CVs récents:                                            │
│  ┌─────────────────────────────────┐                        │
│  │ CV Ingénieur (21 Mai 2026)      │ ⭐ 78   📥 📊         │
│  ├─────────────────────────────────┤                        │
│  │ CV Manager (19 Mai 2026)        │ ⭐ 65   📥 📊         │
│  └─────────────────────────────────┘                        │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 4. Créer/Éditer CV

### 4.1 Sélection du modèle
```
┌────────────────────────────────────────────────────────────┐
│  Étape 1: Choisir un modèle                                 │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Modern  │  │ Classic  │  │Minimalist│  │Executive │   │
│  │          │  │          │  │          │  │   👑    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  [Continuer] ou [Charger depuis modèle précédent]          │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

### 4.2 Formulaire CV (Section principale)
```
┌────────────────────────────────────────────────────────────┐
│  Créer un CV - Modern Template                              │
├────────────────────────────────────────────────────────────┤
│                                                              │
│ Gauche (Formulaire):        │ Droite (Aperçu en temps réel)│
│                             │                              │
│ 📋 INFORMATIONS PERSONNELLES│  ┌──────────────────────┐   │
│ Nom: [_________]            │  │ PRÉNOM NOM           │   │
│ Email: [_________]          │  │ email@exemple.com    │   │
│ Tel: [_________]            │  │ +237 XXX XXX XXX     │   │
│ Localisation: [_________]   │  │                      │   │
│ URL Site: [_________]       │  │ 📍 Cameroun          │   │
│ Resumé: [_________]         │  │                      │   │
│                             │  │ 📝 Lorem ipsum...    │   │
│ 🎓 FORMATION                │  │                      │   │
│ [+ Ajouter Formation]       │  │ FORMATION            │   │
│                             │  │ Bac+5 Informatique   │   │
│ 💼 EXPÉRIENCE               │  │                      │   │
│ [+ Ajouter Expérience]      │  │ EXPÉRIENCE           │   │
│                             │  │ Ingénieur...         │   │
│ 🏆 COMPÉTENCES              │  │                      │   │
│ [+ Ajouter Compétence]      │  │ COMPÉTENCES          │   │
│                             │  │ React, Node.js...    │   │
│ 🤖 [IA Correction] [ATS]    │  │                      │   │
│                             │  │ [📥 Export] [🔄Sync] │   │
│ [Enregistrer] [Annuler]     │  └──────────────────────┘   │
│                             │                              │
└────────────────────────────────────────────────────────────┘
```

---

## 5. Feature IA - Analyse Complète

### 5.1 Écran de résultats
```
┌────────────────────────────────────────────────────────────┐
│  Analyse IA de votre CV                                     │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Score ATS: 78/100  ⭐⭐⭐⭐                        │   │
│  │ Probabilité d'être remarqué par les RH: 85%       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  ⚠️  ERREURS DÉTECTÉES:                                    │
│  1. Pas de photo de profil professionnelle                │
│  2. Dates d'emploi mal formatées                         │
│  3. Manque de verbes d'action                            │
│  4. Pas de résumé professionnel                          │
│                                                              │
│  ✨ AMÉLIORATIONS SUGGÉRÉES:                              │
│  1. Ajouter des chiffres/résultats mesurables           │
│  2. Utiliser mots-clés du secteur (Agile, Scrum)       │
│  3. Réorganiser formations: Plus récent en premier      │
│  4. Développer section compétences techniques           │
│                                                              │
│  🎯 MOTS-CLÉS MANQUANTS:                                 │
│  • Cloud Architecture  • Machine Learning  • DevOps     │
│  • API REST • Docker • Kubernetes                        │
│                                                              │
│  💡 CONSEILS PERSONNALISÉS:                              │
│  Votre CV manque de leadership. Ajoutez au moins        │
│  une réalisation où vous avez mené une équipe.          │
│                                                              │
│  [📥 Télécharger rapport] [✏️ Corriger] [🔄 Réanalyser]  │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 6. Export PDF

```
┌────────────────────────────────────────────────────────────┐
│  Exporter votre CV                                          │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Format:                                                    │
│  ○ PDF Standard    ○ PDF + Lettre de motivation           │
│                                                              │
│  Nom du fichier: [CV_Prenom_Nom.pdf]                      │
│                                                              │
│  Options:                                                   │
│  ☐ Inclure photo de profil                               │
│  ☐ Inclure QR Code (liens professionels)                │
│  ☐ Inclure watermark CVGenius (Free plan)               │
│                                                              │
│         [📥 Télécharger] ou [📧 Envoyer par email]       │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 7. Pricing/Subscription

```
┌────────────────────────────────────────────────────────────┐
│  Passer à Premium - Débloquez tout le potentiel           │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────────────────┐  ┌─────────────────────────┐  │
│  │ FREE                    │  │ PREMIUM ⭐              │  │
│  │ 0 XOF                   │  │ 5,000 XOF/mois ou      │  │
│  │                         │  │ 50,000 XOF/an (-17%)   │  │
│  ├─────────────────────────┤  ├─────────────────────────┤  │
│  │ ✓ 1 CV/mois             │  │ ✓ CVs illimités        │  │
│  │ ✓ IA basique            │  │ ✓ IA avancée           │  │
│  │ ✓ Modèles basiques      │  │ ✓ Tous modèles         │  │
│  │ ✓ 1 Export/mois         │  │ ✓ Exports illimités    │  │
│  │ ✗ Watermark             │  │ ✓ Sans watermark       │  │
│  │ ✗ Score ATS             │  │ ✓ Score ATS complet    │  │
│  │ ✗ Lettres motivation    │  │ ✓ Lettres motivation   │  │
│  │                         │  │ ✓ Support prioritaire  │  │
│  │ [Rester Free]           │  │ [S'abonner Maintenant] │  │
│  └─────────────────────────┘  └─────────────────────────┘  │
│                                                              │
│  Méthode de paiement: [Orange Money] [MTN Mobile Money]  │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 8. Profil Utilisateur

```
┌────────────────────────────────────────────────────────────┐
│  Mon Profil                                                 │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Informations de compte:                                   │
│  Nom: [________________]                                   │
│  Email: [________________]                                 │
│  Téléphone: [________________]                             │
│                                                              │
│  Plan actuel: FREE                                         │
│  Membre depuis: 15 Mai 2026                               │
│  Dernière connexion: 11 Mai 2026                          │
│                                                              │
│  Sécurité:                                                 │
│  [Changer mot de passe] [Authentification 2FA]           │
│                                                              │
│  Préférences:                                              │
│  ☐ Recevoir newsletters                                  │
│  ☐ Notifications email                                   │
│                                                              │
│  Données:                                                  │
│  [📥 Télécharger mes données] [🗑️ Supprimer compte]     │
│                                                              │
│           [Enregistrer] [Annuler]                         │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 9. Dashboard Admin

```
┌────────────────────────────────────────────────────────────┐
│  ADMIN PANEL - CVGenius AI                                  │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  📊 STATISTIQUES:                                          │
│  Utilisateurs: 1,234  |  CVs créés: 5,678  |  Revenus: 2M  │
│                                                              │
├────────────────────────────────────────────────────────────┤
│  Navigation Admin:                                          │
│  👥 Utilisateurs  📄 CVs  💳 Subscriptions  🎨 Templates   │
│  💰 Revenus       📈 Analytics  📧 Messages                 │
│                                                              │
├─ Utilisateurs ────────────────────────────────────────────┤
│  ID  │ Email              │ Plan      │ Créé      │ Actions │
│  1   │ user@exemple.com   │ premium   │ 15-05-26  │ ⋯      │
│  2   │ john@exemple.com   │ free      │ 10-05-26  │ ⋯      │
│  3   │ marie@exemple.com  │ premium   │ 08-05-26  │ ⋯      │
│                                                              │
│  [Paginer ← 1 2 3 →]                                      │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 10. Responsive Design (Mobile)

```
┌──────────────────┐
│ ☰  CVGenius AI   │
├──────────────────┤
│                  │
│  Créez votre CV  │
│  en 20 secondes  │
│                  │
│ [Créer Gratuitement]
│                  │
├──────────────────┤
│ Bienvenue, User! │
│                  │
│ Plan: FREE       │
│ CVs: 1/1         │
│                  │
│ [Créer CV]       │
│ [Mes CVs]        │
│ [Profil]         │
│ [Logout]         │
│                  │
└──────────────────┘
```

---

## 11. Couleurs & Typographie

### Palette de couleurs:
- **Primaire:** #6366F1 (Indigo) - Confiance, technologie
- **Secondaire:** #EC4899 (Rose) - Énergie, créativité
- **Succès:** #10B981 (Vert) - Validation
- **Erreur:** #EF4444 (Rouge)
- **Fond:** #FFFFFF, #F9FAFB
- **Texte:** #1F2937 (Gris foncé)

### Typographie:
- **Heading:** Inter Bold, 32px
- **Body:** Inter Regular, 16px
- **Small:** Inter Regular, 14px

---

## 12. User Flow Principle

```
LANDING → SIGN UP/LOGIN → DASHBOARD → CREATE CV → AI ANALYSIS → EXPORT → SUBSCRIBE
   ↓            ↓              ↓            ↓           ↓           ↓        ↓
 Landing    Authentification  Overview   Form Builder  Score ATS   PDF    Paiement
            (Supabase)        Dashboard   Live Preview  Report             (Orange/MTN)
```

---

**Mise à jour:** 11 Mai 2026  
**Status:** 🎨 Wireframes complètes - Prêt pour développement UI/UX
