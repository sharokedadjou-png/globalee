# CVGenius AI - Backend API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.cvgenius.ai
```

---

## Authentication

### Register
**POST** `/auth/register`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "email": "john@example.com",
    "name": "John Doe",
    "plan": "free"
  },
  "token": "jwt_token"
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

Response:
```json
{
  "success": true,
  "token": "jwt_token",
  "user": { ... }
}
```

### Logout
**POST** `/auth/logout`
- Headers: `Authorization: Bearer {token}`

---

## CVs API

### Get All User CVs
**GET** `/cvs`
- Headers: `Authorization: Bearer {token}`

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "CV Ingénieur",
      "template": "modern",
      "ats_score": 78,
      "created_at": "2026-05-11T10:00:00Z"
    }
  ]
}
```

### Get Single CV
**GET** `/cvs/:id`
- Headers: `Authorization: Bearer {token}`

### Create CV
**POST** `/cvs`
- Headers: `Authorization: Bearer {token}`
- Body:
```json
{
  "title": "Mon CV",
  "template": "modern",
  "content": {
    "personalInfo": {...},
    "experience": [...],
    "education": [...],
    "skills": [...]
  }
}
```

### Update CV
**PUT** `/cvs/:id`
- Headers: `Authorization: Bearer {token}`
- Body: (same as Create)

### Delete CV
**DELETE** `/cvs/:id`
- Headers: `Authorization: Bearer {token}`

---

## AI Analysis API

### Analyze CV
**POST** `/analysis/analyze-cv`
- Headers: `Authorization: Bearer {token}`
- Body:
```json
{
  "cv_id": "uuid"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "ats_score": 78,
    "errors": [
      "Pas de photo professionnelle",
      "Dates mal formatées"
    ],
    "improvements": [
      "Ajouter des résultats mesurables",
      "Utiliser des mots-clés du secteur"
    ],
    "keywords": {
      "missing": ["Cloud", "DevOps"],
      "present": ["React", "Node.js"]
    }
  }
}
```

---

## Subscription API

### Get Subscription
**GET** `/subscriptions/current`
- Headers: `Authorization: Bearer {token}`

Response:
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "plan": "free",
    "status": "active",
    "start_date": "2026-05-11",
    "end_date": null
  }
}
```

### Upgrade Plan
**POST** `/subscriptions/upgrade`
- Headers: `Authorization: Bearer {token}`
- Body:
```json
{
  "plan": "premium",
  "payment_method": "orange-money"
}
```

---

## Payment API

### Initialize Payment
**POST** `/payments/initialize`
- Headers: `Authorization: Bearer {token}`
- Body:
```json
{
  "amount": 5000,
  "payment_method": "orange-money",
  "phone_number": "+237XXXXXXXXX"
}
```

Response:
```json
{
  "success": true,
  "payment_ref": "PAY_xxxxx",
  "redirect_url": "https://..."
}
```

### Verify Payment
**POST** `/payments/verify`
- Body:
```json
{
  "payment_ref": "PAY_xxxxx"
}
```

---

## Admin API

### Get Dashboard Stats
**GET** `/admin/stats`
- Headers: `Authorization: Bearer {admin_token}`

Response:
```json
{
  "success": true,
  "data": {
    "totalUsers": 1234,
    "totalCVs": 5678,
    "totalRevenue": 2000000,
    "activeSubscriptions": 345,
    "monthlyRevenue": 500000,
    "growth": {
      "users": "15%",
      "revenue": "22%"
    }
  }
}
```

### Get All Users
**GET** `/admin/users?page=1&limit=50`
- Headers: `Authorization: Bearer {admin_token}`

### Get All Payment Logs
**GET** `/admin/payments?month=05&year=2026`
- Headers: `Authorization: Bearer {admin_token}`

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid input",
  "details": "Email is required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Authentication failed",
  "message": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found",
  "resource": "CV"
}
```

### 429 Too Many Requests
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "retryAfter": 60
}
```

### 500 Server Error
```json
{
  "success": false,
  "error": "Internal server error",
  "trace_id": "xxxxx"
}
```

---

## Rate Limits

- **Public endpoints:** 30 requests/minute per IP
- **Authenticated endpoints:** 100 requests/minute per user
- **Admin endpoints:** 200 requests/minute per admin

---

**API Version:** 1.0.0  
**Last Updated:** 11 Mai 2026
