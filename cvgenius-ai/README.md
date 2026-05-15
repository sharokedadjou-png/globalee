# CVGenius AI - Startup SaaS IA

> Créez votre CV en 20 secondes avec l'IA | Score ATS + Corrections automatiques

## 📋 Table des matières

- [Overview](#overview)
- [Stack Technique](#stack-technique)
- [Structure du Projet](#structure-du-projet)
- [Getting Started](#getting-started)
- [Documentation](#documentation)
- [Déploiement](#déploiement)
- [Roadmap](#roadmap)

---

## 🎯 Overview

**CVGenius AI** est une plateforme SaaS qui utilise l'IA pour:
- ✨ Créer des CVs professionnels en 20 secondes
- 📊 Analyser le score ATS automatiquement
- 🤖 Corriger et améliorer vos CVs
- 📥 Exporter en PDF sans watermark (Premium)
- 💰 Monétisation: Free tier + Premium

**Public cible:** Étudiants, chercheurs d'emploi, jeunes diplômés (Cameroun + Afrique)

---

## 🛠️ Stack Technique

### Frontend
- **React 18** - UI library
- **Next.js 14** - Framework React/SSR
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Supabase Client** - Auth & DB

### Backend
- **Node.js 20** - Runtime
- **Express.js** - API Framework
- **PostgreSQL** (Supabase) - Database
- **JWT** - Authentication
- **OpenAI API** - AI Engine

### Infrastructure
- **Vercel** - Frontend hosting
- **Railway** - Backend hosting
- **Supabase** - Database + Auth
- **Stripe** - Paiement (future)

### Mobile (Phase 2)
- **React Native** - Cross-platform
- **Expo** - Development

---

## 📁 Structure du Projet

```
cvgenius-ai/
│
├── client/                    # Frontend Next.js
│   ├── pages/
│   │   ├── index.js          # Landing page
│   │   ├── dashboard.js       # User dashboard
│   │   ├── create-cv.js       # CV builder
│   │   ├── analyze.js         # AI analysis
│   │   ├── pricing.js         # Pricing page
│   │   └── auth/
│   │       ├── login.js
│   │       └── signup.js
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── CVBuilder.js
│   │   ├── AIAnalysis.js
│   │   └── ...
│   ├── styles/
│   ├── .env.local             # Local env vars
│   └── package.json
│
├── server/                    # Backend Express
│   ├── routes/
│   │   ├── auth.js            # Authentication endpoints
│   │   ├── cvs.js             # CV CRUD endpoints
│   │   ├── analysis.js        # AI analysis endpoints
│   │   ├── payments.js        # Payment endpoints
│   │   └── admin.js           # Admin endpoints
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── errorHandler.js
│   ├── services/
│   │   ├── supabaseService.js # DB queries
│   │   ├── openaiService.js   # OpenAI calls
│   │   └── paymentService.js  # Payment processing
│   ├── app.js                 # Express app setup
│   ├── server.js              # Entry point
│   ├── .env                   # Server env vars
│   └── package.json
│
├── database/                  # Database layer
│   ├── migrations/
│   │   └── 001_init.sql       # Initial schema
│   ├── seeds/
│   │   └── seed_templates.sql # Template data
│   └── .env.example
│
├── ai-engine/                 # AI integration
│   ├── atsAnalyzer.js         # ATS scoring logic
│   ├── cvCorrector.js         # CV improvement suggestions
│   ├── keywordExtractor.js    # Keyword analysis
│   └── prompts.js             # OpenAI prompts
│
├── admin/                     # Admin dashboard
│   ├── pages/
│   │   ├── dashboard.js
│   │   ├── users.js
│   │   └── analytics.js
│   ├── components/
│   ├── .env.local
│   └── package.json
│
├── docs/                      # Documentation
│   ├── API.md                 # API documentation
│   ├── DATABASE.md
│   └── DEPLOYMENT.md
│
├── STARTUP_PLAN.md            # Business plan
├── WIREFRAMES.md              # UI/UX wireframes
├── DATABASE_CONFIG.md         # DB setup guide
├── README.md                  # This file
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+ (ou Supabase account)
- OpenAI API key
- Git

### Installation

#### 1. Clone et setup
```bash
git clone https://github.com/yourname/cvgenius-ai.git
cd cvgenius-ai

# Install dependencies
cd client && npm install && cd ..
cd server && npm install && cd ..
cd admin && npm install && cd ..
```

#### 2. Configuration des variables
```bash
# Server .env
cp server/.env.example server/.env
# Éditer server/.env avec credentials Supabase & OpenAI

# Client .env.local
cp client/.env.example client/.env.local
# Ajouter NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY

# Admin .env.local
cp admin/.env.example admin/.env.local
```

#### 3. Database setup
```bash
cd database

# Option A: Via Supabase Dashboard
# - Copier contenu migrations/001_init.sql
# - Exécuter dans Supabase SQL Editor

# Option B: Via Supabase CLI
supabase migration up

# Seed templates
supabase db push seeds/seed_templates.sql
```

#### 4. Development servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Server sur http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# Client sur http://localhost:3000
```

**Terminal 3 - Admin:**
```bash
cd admin
npm run dev
# Admin sur http://localhost:3001
```

---

## 📚 Documentation

- [API Documentation](docs/API.md) - Endpoints REST
- [Database Schema](DATABASE_CONFIG.md) - BD & tables
- [Wireframes & UI](WIREFRAMES.md) - Interface design
- [Deployment Guide](docs/DEPLOYMENT.md) - Production setup
- [Business Plan](STARTUP_PLAN.md) - Strategy & roadmap

---

## 🚢 Déploiement

### Frontend (Vercel)
```bash
cd client
vercel deploy
```

### Backend (Railway)
```bash
# Push to Railway
railway deploy
# ou via GitHub integration
```

### Database (Supabase)
Déjà hébergé sur Supabase - pas de déploiement nécessaire

### Env Vars Production
À configurer dans:
- Vercel: Environment variables
- Railway: Settings → Environment

---

## 📊 Roadmap

### Phase 1 ✨ (Semaines 1-8)
- [x] Architecture & Planning
- [ ] Frontend MVP (Landing, Auth, Dashboard, CV Builder)
- [ ] Backend API (Auth, CVs, Users)
- [ ] Database setup
- [ ] OpenAI integration (ATS scoring)
- [ ] Basic Styling

### Phase 2 🎨 (Semaines 9-12)
- [ ] AI Analysis feature (Errors, Improvements)
- [ ] PDF Export
- [ ] Payment integration (Orange Money, MTN)
- [ ] Admin Dashboard MVP
- [ ] Email notifications

### Phase 3 📱 (Semaines 13-16)
- [ ] Android App (React Native)
- [ ] Sync avec backend
- [ ] Push notifications
- [ ] Offline mode

### Phase 4 🤖 (Mois 6+)
- [ ] Marketplace emplois
- [ ] IA entretien d'embauche
- [ ] Advanced analytics
- [ ] Partenariats recruteurs

---

## 💡 Features Clés

### ✨ AI-Powered CV Creation
Création en temps réel avec suggestions IA

### 📊 Score ATS
Analyse automatique du potentiel d'être remarqué par les RH

### 🎯 Smart Recommendations
Erreurs détectées + améliorations suggérées + mots-clés manquants

### 📥 Multiple Export Formats
PDF, PDF + Lettre de motivation, HTML

### 💳 Flexible Pricing
- **Free:** 1 CV/mois + watermark
- **Premium:** Illimité + IA avancée

### 🌍 Localized Payments
Orange Money & MTN Mobile Money pour Cameroun

---

## 🔒 Sécurité

- ✅ JWT authentication
- ✅ Row-Level Security (Supabase RLS)
- ✅ Password hashing (bcrypt)
- ✅ HTTPS everywhere
- ✅ Rate limiting
- ✅ Input validation
- ✅ CORS configuration

---

## 📞 Support & Contact

- **Email:** support@cvgenius.ai
- **Website:** https://cvgenius.ai
- **Twitter:** @cvgeniusai
- **TikTok:** @cvgeniusai

---

## 📄 License

MIT License - voir LICENSE file

---

## 👥 Équipe

- **Founder & Product:** [Nom]
- **Lead Dev:** [Nom]
- **AI/ML:** [Nom]
- **Design:** [Nom]

---

**Créé avec ❤️ pour les chercheurs d'emploi africains**

Dernière mise à jour: 11 Mai 2026
