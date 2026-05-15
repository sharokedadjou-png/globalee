# CVGenius AI - Plan Startup SaaS

## Étape 1 — Nom Officiel
**Choix : CVGenius AI**

Alternative : Global CV IA

---

## Étape 2 — Stack Professionnelle

### Frontend
- React
- Next.js
- Tailwind CSS
- Framer Motion

### Backend
- Node.js
- Express.js

### Base de données
- PostgreSQL
- Supabase

### IA
- OpenAI API

### Paiement Cameroun
- Orange Money
- MTN Mobile Money

---

## Étape 3 — Fonctionnalités MVP (Version 1)

### Module Utilisateur
- [ ] Inscription
- [ ] Connexion
- [ ] Dashboard
- [ ] Création CV IA
- [ ] Correction IA
- [ ] Modèles CV
- [ ] Export PDF

### Module Admin
- [ ] Gestion utilisateurs
- [ ] Statistiques
- [ ] Abonnements
- [ ] Revenus
- [ ] Gestion templates

---

## Étape 4 — Architecture du Projet

```
cvgenius-ai/
│
├── client/                 # Frontend Next.js React
├── server/                 # Backend Node.js Express
├── admin/                  # Dashboard admin
├── database/               # Migrations PostgreSQL
├── ai-engine/              # Intégrations OpenAI
└── mobile-app/             # App Android (Phase 2)
```

---

## Étape 5 — Base de Données

### Table: users
- `id` (UUID, PK)
- `name` (VARCHAR)
- `email` (VARCHAR, UNIQUE)
- `password` (VARCHAR)
- `plan` (VARCHAR) - free/premium
- `created_at` (TIMESTAMP)

### Table: cvs
- `id` (UUID, PK)
- `user_id` (UUID, FK)
- `title` (VARCHAR)
- `content` (TEXT)
- `template` (VARCHAR)
- `created_at` (TIMESTAMP)

### Table: subscriptions
- `id` (UUID, PK)
- `user_id` (UUID, FK)
- `plan` (VARCHAR)
- `amount` (DECIMAL)
- `payment_method` (VARCHAR)
- `status` (VARCHAR)
- `created_at` (TIMESTAMP)

---

## Étape 6 — Stratégie de Monétisation

### Plan Gratuit (Free)
- 1 CV par mois
- Watermark sur exports
- Modèles basiques
- IA standard

### Plan Premium
- Export illimité
- IA avancée (score ATS, corrections détaillées)
- Modèles premium
- Lettres de motivation illimitées
- Sans watermark

---

## Étape 7 — Stratégie Marketing

### TikTok
**Contenu viral:**
- Transformations CV avant/après
- Erreurs CV courantes
- "CV créé en 20 secondes"
- Conseils ATS
- Testimonials utilisateurs

### Facebook Ads
**Ciblage:**
- Étudiants
- Chercheurs d'emploi
- Jeunes diplômés
- Géolocalisation Cameroun + Afrique francophone

---

## Étape 8 — Fonction IA Spéciale (Killer Feature)

### "Analyser mon CV"
L'IA donne automatiquement :
- **Score ATS** (0-100)
- **Erreurs détectées** (liste numérotée)
- **Améliorations suggérées** (par section)
- **Conseils** (tendances marché, mots-clés manquants)
- **Benchmark** (comparaison avec CVs performants)

**Impact:** Cette feature est le différenciateur majeur

---

## Étape 9 — Déploiement

### Infrastructure
- **Frontend:** Vercel
- **Backend:** Railway
- **Base de données:** Supabase (PostgreSQL managé)
- **Stockage:** Supabase Storage pour PDFs

### Domaine
- cvgenius.ai (option 1)
- cvgeniusai.com (option 2)

---

## Étape 10 — Roadmap de Lancement

### Phase 1 — Web App (MVP)
**Timeline: 8-12 semaines**
- Frontend Next.js + Tailwind
- Backend Express
- Base PostgreSQL
- Intégration OpenAI
- Paiement (Orange Money, MTN)

### Phase 2 — App Android
**Timeline: 12-16 semaines après Phase 1**
- React Native
- Sync avec backend
- Push notifications

### Phase 3 — Marketplace Emplois
**Timeline: 6 mois après Phase 2**
- Listings d'emplois
- CV matching automatique
- Candidatures directes

### Phase 4 — IA Entretien d'Embauche
**Timeline: 9 mois après Phase 2**
- Simulation entretiens
- Feedback personnalisé
- Préparation ATS + humain

---

## Points Clés de Succès

✅ **Feature différenciante:** Score ATS + analyse IA complète  
✅ **Pricing Cameroun:** Orange Money + MTN Mobile Money  
✅ **Marketing viral:** TikTok + Facebook Ads  
✅ **UX simple:** Créer CV en 20 secondes  
✅ **Plan gratuit:** Convertir après usage  

---

## Prochaines Étapes Immédiates

1. [ ] Valider le nom "CVGenius AI"
2. [ ] Créer les wireframes UI/UX
3. [ ] Configurer PostgreSQL Supabase
4. [ ] Setup du repo Git avec structure monorepo
5. [ ] Créer authentification (Supabase Auth)
6. [ ] Tester intégration OpenAI API
7. [ ] Implémenter score ATS prototype

---

**Status:** 📋 Plan finalisé - Prêt pour développement  
**Mise à jour:** 11 Mai 2026
