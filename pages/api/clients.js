// pages/api/clients.js - Gestion des clients
export default function handler(req, res) {
  if (req.method === 'GET') {
    const clients = [
      {
        id: 'INV-1001',
        fullname: 'Amina Diop',
        country: 'Sénégal',
        phone: '+221771234567',
        email: 'amina.diop@example.com',
        status: 'Actif',
        totalInvested: 250000,
        totalBalance: 287500,
        created_at: '2026-01-15',
      },
      {
        id: 'INV-1002',
        fullname: 'Lucien Kouassi',
        country: 'Côte d\'Ivoire',
        phone: '+225074512389',
        email: 'lucien.k@example.com',
        status: 'Validation',
        totalInvested: 100000,
        totalBalance: 105000,
        created_at: '2026-02-20',
      },
    ];
    res.status(200).json({ success: true, data: clients });
  } else if (req.method === 'POST') {
    const { fullname, country, phone, email } = req.body;
    
    if (!fullname || !phone || !email) {
      return res.status(400).json({ success: false, message: 'Champs requis manquants' });
    }

    const newClient = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      fullname,
      country,
      phone,
      email,
      status: 'Actif',
      totalInvested: 0,
      totalBalance: 0,
      created_at: new Date().toISOString().split('T')[0],
    };

    res.status(201).json({ success: true, data: newClient, message: 'Client créé avec succès' });
  } else {
    res.status(405).json({ success: false, message: 'Méthode non autorisée' });
  }
}
