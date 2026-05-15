// pages/api/auth.js - Authentification
export default function handler(req, res) {
  if (req.method === 'POST') {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email et mot de passe requis' });
    }

    // Vérification de démonstration
    if (email === 'admin@investii.com' && password === 'Demo1234') {
      return res.status(200).json({
        success: true,
        message: 'Authentification réussie',
        token: 'demo_token_' + Math.random().toString(36).substr(2, 9),
        user: {
          id: 'admin',
          email: email,
          role: 'admin',
          name: 'Administrateur',
        },
      });
    }

    res.status(401).json({ success: false, message: 'Identifiants incorrects' });
  } else {
    res.status(405).json({ success: false, message: 'Méthode non autorisée' });
  }
}
