// pages/api/stats.js - Statistiques générales
export default function handler(req, res) {
  if (req.method === 'GET') {
    const stats = {
      totalClients: 128,
      activeInvestments: 42,
      totalInvested: 5250000,
      totalProfit: 687500,
      averageROI: 15.8,
      platformHealth: 99.9,
      recentTransactions: 234,
      activeUsers: 87,
    };
    res.status(200).json({ success: true, data: stats });
  } else {
    res.status(405).json({ success: false, message: 'Méthode non autorisée' });
  }
}
