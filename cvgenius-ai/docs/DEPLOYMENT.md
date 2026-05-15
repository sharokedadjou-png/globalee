# Deployment Guide - CVGenius AI

## 🚀 Production Deployment

### Prerequisites
- Supabase Project (Production)
- Vercel Account
- Railway Account
- GitHub Repository
- Domain Name (optional)

---

## Frontend Deployment (Vercel)

### Step 1: Connect GitHub Repository
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import Git Repository: `cvgenius-ai`
4. Select `client/` as root directory

### Step 2: Environment Variables
In Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=https://api.cvgenius.ai
NEXT_PUBLIC_ANALYTICS_ID=google-analytics-id
```

### Step 3: Deploy
```bash
# Via CLI
vercel deploy --prod

# Or auto-deploy on git push to main branch
```

### Result
- URL: `https://cvgenius-ai.vercel.app`
- Custom domain: `https://cvgenius.ai`

---

## Backend Deployment (Railway)

### Step 1: Connect to Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
cd server
railway init
```

### Step 2: Environment Variables
In Railway Dashboard → Variables:

```
NODE_ENV=production
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=sk-...
ORANGE_MONEY_API_KEY=...
MTN_MONEY_API_KEY=...
JWT_SECRET=your-secret-key
FRONTEND_URL=https://cvgenius.ai
DATABASE_URL=postgresql://user:pass@host:5432/cvgenius_ai
```

### Step 3: Deploy
```bash
# Via CLI
railway up

# Or connect GitHub for auto-deploy
railway link --service server
```

### Result
- URL: `https://api-cvgenius.railway.app`
- Environment: Production

---

## Database (Supabase Production)

### Already Hosted ✅
Supabase handles:
- PostgreSQL hosting
- Automatic backups
- SSL certificates
- Scaling

### Additional Setup:

1. **Enable backups**
   - Settings → Backups → Enable daily backups

2. **Configure RLS policies**
   - All tables should have Row-Level Security enabled

3. **Setup webhooks** (optional)
   - For email notifications on events

4. **Monitor performance**
   - Database → Query performance
   - Check slow queries

---

## Domain Configuration

### Setup Custom Domain

**Step 1: Vercel Frontend**
1. Vercel Dashboard → Domains
2. Add domain: `cvgenius.ai`
3. Add DNS records provided by Vercel

**Step 2: Railway API**
1. Railway Dashboard → API Service → Settings
2. Custom domain: `api.cvgenius.ai`
3. Add CNAME record to your DNS provider

**Step 3: DNS Provider (Namecheap, Route53, etc.)**
Add these records:
```
A Record: cvgenius.ai → Vercel IP
CNAME: api.cvgenius.ai → api-cvgenius.railway.app
CNAME: www.cvgenius.ai → cvgenius.ai
```

---

## SSL Certificates

### Automatic SSL (Recommended)
- ✅ Vercel: Auto-generated & renewed
- ✅ Railway: Auto-generated & renewed
- ✅ Supabase: Auto-generated & renewed

### Manual Setup (if needed)
```bash
# Generate certificate
certbot certonly --standalone -d cvgenius.ai

# This creates certificates in /etc/letsencrypt/live/cvgenius.ai/
```

---

## CI/CD Pipeline

### GitHub Actions (Auto-Deploy)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: |
          npm install -g vercel
          vercel deploy --prod --token ${{ secrets.VERCEL_TOKEN }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway up --token ${{ secrets.RAILWAY_TOKEN }}
```

### Setup Secrets in GitHub:
- `VERCEL_TOKEN` - From Vercel Settings
- `RAILWAY_TOKEN` - From Railway Account

---

## Database Migrations (Production)

### Safe Migration Process:

1. **Test migrations locally**
```bash
# Local Supabase setup
supabase start
supabase migration up
```

2. **Create migration file**
```sql
-- migrations/002_add_feature.sql
ALTER TABLE users ADD COLUMN new_field VARCHAR(255);
```

3. **Push to production**
```bash
# Via Supabase CLI
supabase migration up --linked
```

4. **Verify**
```bash
supabase migration list --linked
```

---

## Monitoring & Logging

### Vercel Monitoring
- Deployment → Logs → Function logs
- Performance → Real Experience Monitoring
- Analytics → Web Core Vitals

### Railway Monitoring
- Service → Logs → View in real-time
- Metrics → CPU, Memory, Network

### Error Tracking (Sentry)
```javascript
// In server and client apps
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

### Database Monitoring (Supabase)
- Database → Logs → Real-time logs
- Replication → Monitor replication lag

---

## Scaling Strategy

### When to Scale:

**Frontend (Vercel)**
- ✅ Auto-scales automatically
- Monitor: Response times, Edge requests

**Backend (Railway)**
- ⚠️ Consider upgrade when:
  - CPU > 80%
  - Memory > 85%
  - Response time > 500ms
- Railway pricing: Pay-per-use ($5 base credit/month)

**Database (Supabase)**
- ⚠️ Upgrade when:
  - Connections > 100
  - Storage > 1GB
- Supabase pricing: Pay-per-use (~$25/month for small projects)

---

## Backup & Recovery

### Automated Backups
- ✅ Supabase: Daily (7 jours) + Weekly (4 semaines)
- ✅ Vercel: Auto-rollback on deployment failure
- ✅ Railway: Auto-restart on crash

### Manual Backup
```bash
# Download database backup
supabase db download

# Restore from backup
supabase db restore <backup-id>
```

### Disaster Recovery Plan
1. **Database failure:** Restore from Supabase backup
2. **API failure:** Rollback via Railway
3. **Frontend failure:** Rollback via Vercel
4. **DNS failure:** Contact domain registrar

---

## Security Checklist

- [ ] HTTPS enabled everywhere
- [ ] Environment variables configured
- [ ] JWT secrets rotated
- [ ] Database RLS policies enabled
- [ ] API rate limiting active
- [ ] CORS configured properly
- [ ] SQL injection protection (parameterized queries)
- [ ] XSS protection (CSP headers)
- [ ] CSRF tokens in place
- [ ] Admin endpoints protected
- [ ] Sensitive logs not exposed
- [ ] API keys not in repository

---

## Performance Optimization

### Frontend
```bash
# Build optimization
npm run build
# Check size
npm run analyze
# Enable caching headers
```

### Backend
```bash
# Database query optimization
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_cvs_user_id ON cvs(user_id);

# Caching strategy
Redis for sessions & rate limiting
```

### Database
- Enable connection pooling
- Archive old records
- Optimize slow queries (check logs)

---

## Deployment Checklist

- [ ] All secrets configured in production
- [ ] Database migrations tested & applied
- [ ] Frontend builds successfully
- [ ] Backend passes tests
- [ ] API endpoints verified
- [ ] SSL certificates valid
- [ ] Backups enabled
- [ ] Monitoring tools active
- [ ] Error tracking configured
- [ ] Performance baselines set
- [ ] Alert rules configured
- [ ] Documentation updated

---

## Rollback Procedure

### Frontend Rollback (Vercel)
1. Vercel Dashboard → Deployments
2. Find previous successful deployment
3. Click "Promote to Production"

### Backend Rollback (Railway)
1. Railway Dashboard → API Service
2. Deployments tab
3. Select previous version → "Redeploy"

### Database Rollback (Supabase)
```bash
supabase db restore <backup-id>
# This creates a new environment with restored data
```

---

## Post-Deployment Verification

```bash
# Check API health
curl https://api.cvgenius.ai/health

# Check database connection
curl https://api.cvgenius.ai/db/status

# Load testing
ab -n 1000 -c 100 https://cvgenius.ai

# Check SSL
curl -I https://cvgenius.ai
```

---

**Deployment Status:** 🚀 Ready for production  
**Last Updated:** 11 Mai 2026
