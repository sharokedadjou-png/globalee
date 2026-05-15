# Configuration Supabase/PostgreSQL - CVGenius AI

## 1. Setup Supabase

### Étape 1: Créer un compte Supabase
1. Aller sur [supabase.com](https://supabase.com)
2. Cliquer "Start your project"
3. S'authentifier avec GitHub (recommandé)
4. Créer nouvelle organisation "CVGenius AI"

### Étape 2: Créer une nouvelle Base de Données
1. Créer un nouveau projet: "cvgenius-ai-prod"
2. Région: Europe (Frankfurt) ou plus proche
3. Database password: Générer un mot de passe sécurisé
4. Sauvegarder en endroit sûr

### Étape 3: Récupérer les credentials
Dans Supabase Dashboard:
- **Aller à:** Settings → API
- Copier:
  - `SUPABASE_URL`: https://your-project.supabase.co
  - `SUPABASE_ANON_KEY`: public key
  - `SUPABASE_SERVICE_ROLE_KEY`: private key (⚠️ Garder secret)

---

## 2. Exécuter les Migrations SQL

### Option A: Via Supabase Dashboard
1. Ouvrir Supabase Dashboard
2. Aller à **SQL Editor**
3. Cliquer **New query**
4. Copier le contenu de `database/migrations/001_init.sql`
5. Cliquer **Run**
6. Vérifier les tables créées sous **Database → Tables**

### Option B: Via CLI (Supabase CLI)
```bash
# Installer CLI
npm install -g supabase

# Se connecter
supabase login

# Vérifier les migrations
supabase migration list

# Appliquer les migrations (depuis cvgenius-ai/)
supabase migration up
```

### Option C: Depuis une application Node.js
```javascript
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const sql = fs.readFileSync('./database/migrations/001_init.sql', 'utf-8');
const queries = sql.split(';').filter(q => q.trim());

for (const query of queries) {
  await supabase.rpc('exec', { sql: query });
}
```

---

## 3. Structure des Tables Détails

### users
```javascript
{
  id: "uuid",
  name: "string",
  email: "string (unique)",
  password: "string (hashed)",
  plan: "free|premium",
  created_at: "timestamp",
  updated_at: "timestamp",
  last_login: "timestamp",
  is_active: "boolean"
}
```

### cvs
```javascript
{
  id: "uuid",
  user_id: "uuid (FK users)",
  title: "string",
  content: "text (JSON)",
  template: "string",
  ats_score: "integer",
  created_at: "timestamp",
  updated_at: "timestamp",
  is_deleted: "boolean"
}
```

### subscriptions
```javascript
{
  id: "uuid",
  user_id: "uuid (FK users)",
  plan: "free|premium",
  amount: "decimal",
  payment_method: "orange-money|mtn-money",
  status: "active|cancelled|expired",
  start_date: "timestamp",
  end_date: "timestamp",
  created_at: "timestamp",
  updated_at: "timestamp"
}
```

### ai_analyses
```javascript
{
  id: "uuid",
  cv_id: "uuid (FK cvs)",
  user_id: "uuid (FK users)",
  ats_score: "integer",
  errors: "jsonb (array)",
  improvements: "jsonb (array)",
  keywords: "jsonb (array)",
  analysis_data: "jsonb (full response)",
  created_at: "timestamp"
}
```

### payment_logs
```javascript
{
  id: "uuid",
  user_id: "uuid (FK users)",
  subscription_id: "uuid (FK subscriptions)",
  amount: "decimal",
  payment_method: "orange-money|mtn-money",
  reference_id: "string",
  status: "pending|completed|failed",
  response: "jsonb",
  created_at: "timestamp"
}
```

---

## 4. Seed Templates

Pour initialiser les modèles:

```sql
INSERT INTO templates (name, slug, description, is_premium) VALUES
    ('Modern CV', 'modern-cv', 'Design épuré et moderne', false),
    ('Classic CV', 'classic-cv', 'Format traditionnel', false),
    ('Minimalist CV', 'minimalist-cv', 'Design minimaliste', false),
    ('Executive CV', 'executive-cv', 'Pour cadres', true),
    ('Creative CV', 'creative-cv', 'Design créatif', true),
    ('Tech CV', 'tech-cv', 'Pour techniciens', false);
```

---

## 5. Sécurité & Row Level Security (RLS)

### Enable RLS on tables
```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cvs ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_analyses ENABLE ROW LEVEL SECURITY;
```

### Policy Example (Voir seulement ses propres données)
```sql
-- Users can see only their own data
CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can view their own CVs
CREATE POLICY "Users can view own CVs"
  ON cvs FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own CVs
CREATE POLICY "Users can create CVs"
  ON cvs FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

---

## 6. Webhooks pour les Événements

### Webhook: Nouvelle Subscription
- **Event:** INSERT on subscriptions
- **Trigger:** Envoyer email confirmation paiement
- **Webhook URL:** https://api.cvgenius.ai/webhooks/subscription-created

### Webhook: CV Analysis Complete
- **Event:** INSERT on ai_analyses
- **Trigger:** Notifier utilisateur
- **Webhook URL:** https://api.cvgenius.ai/webhooks/analysis-complete

---

## 7. Backups & Disaster Recovery

### Autosave Supabase
✅ Supabase fait les backups **automatiquement**:
- Daily backups (7 jours rétention)
- Weekly backups (4 semaines)
- Point-in-time recovery

### Configuration Manual
Dans Supabase Dashboard:
- Settings → Backups → Enable automatic backups
- Configurer le calendrier de backup

---

## 8. Variables d'Environnement (.env)

**À ajouter dans chaque module:**

```bash
# .env.local (Front-end)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# .env (Back-end)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_ADMIN_KEY=your-admin-key

# DB Direct Access
DATABASE_URL=postgresql://user:pass@host:5432/cvgenius_ai

# API Keys
OPENAI_API_KEY=sk-...
ORANGE_MONEY_API_KEY=...
MTN_MONEY_API_KEY=...
```

⚠️ **NE JAMAIS committer .env !** Ajouter à `.gitignore`

---

## 9. Testing de la Base

### Test de connexion
```javascript
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Test simple
const { data, error } = await supabase
  .from('templates')
  .select('*');

if (error) {
  console.error('Erreur:', error);
} else {
  console.log('✅ Connexion réussie! Templates:', data);
}
```

---

## 10. Checklist Setup

- [ ] Compte Supabase créé
- [ ] Projet créé et credentials récupérées
- [ ] Migrations SQL exécutées
- [ ] Tables vérifiées dans Dashboard
- [ ] Templates seedés
- [ ] RLS policies en place
- [ ] Webhooks configurés
- [ ] .env local avec credentials
- [ ] Test de connexion passé
- [ ] Backups enabled

---

**Status:** 📊 Configuration DB complète  
**Date:** 11 Mai 2026
