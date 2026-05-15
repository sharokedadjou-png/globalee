// pages/api/investments.js - Gestion des investissements
export default function handler(req, res) {
  if (req.method === 'GET') {
    const investments = [
      {
        id: 1,
        client_id: 'INV-1001',
        plan: 'Gold',
        amount: 50000,
        roi: '25%',
        duration: '60 jours',
        status: 'Actif',
        progress: 65,
        start_date: '2026-04-01',
      },
      {
        id: 2,
        client_id: 'INV-1001',
        plan: 'Starter',
        amount: 100000,
        roi: '10%',
        duration: '30 jours',
        status: 'Complété',
        progress: 100,
        start_date: '2026-03-01',
      },
    ];
    res.status(200).json({ success: true, data: investments });
  } else if (req.method === 'POST') {
    const { client_id, plan, amount } = req.body;
    
    if (!client_id || !plan || !amount) {
      return res.status(400).json({ success: false, message: 'Données d\'investissement manquantes' });
    }

    const newInvestment = {
      id: Math.floor(Math.random() * 10000),
      client_id,
      plan,
      amount,
      roi: plan === 'Gold' ? '25%' : plan === 'VIP' ? '40%' : '10%',
      duration: plan === 'Gold' ? '60 jours' : plan === 'VIP' ? '90 jours' : '30 jours',
      status: 'Actif',
      progress: 5,
      start_date: new Date().toISOString().split('T')[0],
    };

    res.status(201).json({ success: true, data: newInvestment, message: 'Investissement créé' });
  } else {
    res.status(405).json({ success: false, message: 'Méthode non autorisée' });
  }
}
