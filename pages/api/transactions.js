// pages/api/transactions.js - Gestion des transactions
export default function handler(req, res) {
  if (req.method === 'GET') {
    const transactions = [
      {
        id: 1,
        client_id: 'INV-1001',
        type: 'Dépôt',
        method: 'Orange Money',
        amount: 50000,
        status: 'Confirmé',
        reference: 'OM-2026-05-001',
        date: '2026-05-10',
      },
      {
        id: 2,
        client_id: 'INV-1001',
        type: 'Investissement',
        method: 'Plateforme',
        amount: -50000,
        status: 'Actif',
        reference: 'INV-2026-05-001',
        date: '2026-05-10',
      },
      {
        id: 3,
        client_id: 'INV-1001',
        type: 'Profit',
        method: 'Automatique',
        amount: 12500,
        status: 'Reçu',
        reference: 'PROFIT-2026-05-001',
        date: '2026-05-12',
      },
    ];
    res.status(200).json({ success: true, data: transactions });
  } else if (req.method === 'POST') {
    const { client_id, type, method, amount } = req.body;
    
    if (!client_id || !type || !method || !amount) {
      return res.status(400).json({ success: false, message: 'Données de transaction manquantes' });
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 100000),
      client_id,
      type,
      method,
      amount,
      status: 'En attente',
      reference: `${type.toUpperCase()}-${new Date().getTime()}`,
      date: new Date().toISOString().split('T')[0],
    };

    res.status(201).json({ success: true, data: newTransaction, message: 'Transaction enregistrée' });
  } else {
    res.status(405).json({ success: false, message: 'Méthode non autorisée' });
  }
}
