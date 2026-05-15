import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function ClientProfilePage() {
  const router = useRouter();
  const [client, setClient] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const mockClient = {
      id: 'INV-1001',
      fullname: 'Amina Diop',
      country: 'Sénégal',
      phone: '+221771234567',
      email: 'amina.diop@example.com',
      status: 'Actif',
      photo: 'https://i.pravatar.cc/260?img=12',
      joinDate: '2026-01-15',
      totalInvested: 250000,
      totalBalance: 287500,
      totalProfit: 37500,
    };

    const mockInvestments = [
      { id: 1, plan: 'Gold', amount: 50000, roi: '25%', duration: '60 jours', status: 'Actif', startDate: '2026-04-01', progress: 65 },
      { id: 2, plan: 'Starter', amount: 100000, roi: '10%', duration: '30 jours', status: 'Complété', startDate: '2026-03-01', progress: 100 },
      { id: 3, plan: 'VIP', amount: 100000, roi: '40%', duration: '90 jours', status: 'Actif', startDate: '2026-05-01', progress: 8 },
    ];

    const mockTransactions = [
      { id: 1, type: 'Dépôt', method: 'Orange Money', amount: 50000, status: 'Confirmé', date: '2026-05-10' },
      { id: 2, type: 'Investissement', method: 'Plateforme', amount: -50000, status: 'Actif', date: '2026-05-10' },
      { id: 3, type: 'Profit', method: 'Automatique', amount: 12500, status: 'Reçu', date: '2026-05-12' },
      { id: 4, type: 'Dépôt', method: 'Carte Visa', amount: 100000, status: 'Confirmé', date: '2026-05-08' },
      { id: 5, type: 'Retrait', method: 'MTN Money', amount: -25000, status: 'Complété', date: '2026-05-09' },
    ];

    setClient(mockClient);
    setInvestments(mockInvestments);
    setTransactions(mockTransactions);
  }, []);

  if (!client) return <div className="text-white text-center py-20">Chargement...</div>;

  return (
    <div className="min-h-screen bg-[#040a1b] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Profil client</p>
            <h1 className="text-4xl md:text-5xl font-bold mt-2">{client.fullname}</h1>
            <p className="text-slate-300 mt-2">ID: {client.id}</p>
          </div>
          <Link href="/clients" className="inline-flex items-center justify-center rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.12em] transition hover:bg-[#cab245]">
            Retour à la liste
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            {/* Client Info */}
            <div className="rounded-[30px] border border-white/10 bg-[#05123a] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
              <div className="grid gap-8 md:grid-cols-[280px_1fr]">
                <div className="flex flex-col items-center gap-5 text-center">
                  <img src={client.photo} alt={client.fullname} className="h-40 w-40 rounded-[32px] object-cover border-4 border-[#d4a63a]" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Statut</p>
                    <p className="mt-2 text-2xl font-bold text-[#56ff9e]">{client.status}</p>
                  </div>
                  <div className="w-full rounded-3xl border border-white/10 bg-[#061346] p-4 text-center">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Date d'adhésion</p>
                    <p className="mt-2 text-lg font-semibold">{new Date(client.joinDate).toLocaleDateString('fr-FR')}</p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-[#061346] p-6">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Pays</p>
                      <p className="mt-3 text-2xl font-bold text-white">{client.country}</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-[#061346] p-6">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Téléphone</p>
                      <p className="mt-3 text-xl font-bold text-white">{client.phone}</p>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-[#061346] p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Email</p>
                    <p className="mt-3 text-xl font-bold text-white">{client.email}</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-3xl bg-gradient-to-br from-[#0f1e4f] to-[#081429] p-5 border border-white/10">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total investi</p>
                      <p className="mt-3 text-3xl font-bold text-[#d4a63a]">{client.totalInvested.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                    <div className="rounded-3xl bg-gradient-to-br from-[#0f1e4f] to-[#081429] p-5 border border-white/10">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Bilan actuel</p>
                      <p className="mt-3 text-3xl font-bold text-[#56ff9e]">{client.totalBalance.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                    <div className="rounded-3xl bg-gradient-to-br from-[#0f1e4f] to-[#081429] p-5 border border-white/10">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Profit total</p>
                      <p className="mt-3 text-3xl font-bold text-green-400">{client.totalProfit.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="rounded-[30px] border border-white/10 bg-[#05123a] shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
              <div className="flex gap-2 border-b border-white/10 p-8 pb-0">
                {['overview', 'investments', 'transactions'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] rounded-t-3xl transition border-b-2 ${
                      activeTab === tab
                        ? 'border-[#d4a63a] bg-[#0a1844] text-[#d4a63a]'
                        : 'border-transparent bg-transparent text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab === 'overview' && 'Aperçu'}
                    {tab === 'investments' && 'Investissements'}
                    {tab === 'transactions' && 'Transactions'}
                  </button>
                ))}
              </div>

              <div className="p-8">
                {/* Investments Tab */}
                {activeTab === 'investments' && (
                  <div className="space-y-4">
                    {investments.map((inv) => (
                      <div key={inv.id} className="rounded-3xl border border-white/10 bg-[#061346] p-6">
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <div>
                            <h4 className="text-xl font-bold">{inv.plan}</h4>
                            <p className="text-sm text-slate-400">Du {new Date(inv.startDate).toLocaleDateString('fr-FR')}</p>
                          </div>
                          <div className={`rounded-full px-4 py-2 text-sm font-semibold ${
                            inv.status === 'Actif' ? 'bg-green-500/20 text-green-300' : 'bg-slate-700 text-slate-200'
                          }`}>
                            {inv.status}
                          </div>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-4 mb-5">
                          <div>
                            <p className="text-xs text-slate-400">Montant</p>
                            <p className="text-lg font-bold text-[#d4a63a]">{inv.amount.toLocaleString('fr-FR')} FCFA</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Rendement</p>
                            <p className="text-lg font-bold text-green-400">{inv.roi}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Durée</p>
                            <p className="text-lg font-bold text-white">{inv.duration}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Progression</p>
                            <p className="text-lg font-bold text-[#d4a63a]">{inv.progress}%</p>
                          </div>
                        </div>
                        <div className="h-3 rounded-full bg-[#041034] overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#56ff9e] via-[#d4a63a] to-[#ffbd47]" style={{ width: `${inv.progress}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Transactions Tab */}
                {activeTab === 'transactions' && (
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-left border-separate border-spacing-y-3">
                      <thead>
                        <tr className="text-xs uppercase tracking-[0.12em] text-slate-400">
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Type</th>
                          <th className="px-4 py-3">Méthode</th>
                          <th className="px-4 py-3">Statut</th>
                          <th className="px-4 py-3 text-right">Montant</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.map((tx) => (
                          <tr key={tx.id} className="bg-[#061346] border border-white/10 rounded-3xl">
                            <td className="px-4 py-4">{new Date(tx.date).toLocaleDateString('fr-FR')}</td>
                            <td className="px-4 py-4 font-semibold">{tx.type}</td>
                            <td className="px-4 py-4 text-slate-300">{tx.method}</td>
                            <td className="px-4 py-4">
                              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                tx.status === 'Confirmé' ? 'bg-green-500/20 text-green-300' :
                                tx.status === 'Actif' ? 'bg-blue-500/20 text-blue-300' :
                                tx.status === 'Complété' ? 'bg-slate-700 text-slate-200' :
                                'bg-yellow-500/20 text-yellow-300'
                              }`}>
                                {tx.status}
                              </span>
                            </td>
                            <td className={`px-4 py-4 text-right font-bold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('fr-FR')} FCFA
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="rounded-3xl bg-gradient-to-br from-[#0f1e4f] to-[#081429] p-6 border border-white/10 text-center">
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Investissements actifs</p>
                        <p className="mt-4 text-5xl font-bold text-[#d4a63a]">{investments.filter(i => i.status === 'Actif').length}</p>
                      </div>
                      <div className="rounded-3xl bg-gradient-to-br from-[#0f1e4f] to-[#081429] p-6 border border-white/10 text-center">
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Transactions totales</p>
                        <p className="mt-4 text-5xl font-bold text-[#56ff9e]">{transactions.length}</p>
                      </div>
                      <div className="rounded-3xl bg-gradient-to-br from-[#0f1e4f] to-[#081429] p-6 border border-white/10 text-center">
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Taux de profit</p>
                        <p className="mt-4 text-5xl font-bold text-green-400">+15%</p>
                      </div>
                    </div>
                    <div className="rounded-3xl bg-[#061346] p-6 border border-white/10">
                      <h3 className="text-xl font-bold mb-4">Historique des rendements</h3>
                      <div className="space-y-3 text-slate-300">
                        <p>Rendement moyen par mois: 5.2%</p>
                        <p>Dernière mise à jour: aujourd'hui à 14:32</p>
                        <p>Compte vérifié et sécurisé</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="rounded-[30px] border border-white/10 bg-[#05123a] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.22)] h-fit">
            <h2 className="text-2xl font-bold mb-6">Actions rapides</h2>
            <div className="space-y-4">
              <Link href="/trading-live" className="block w-full rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold text-center uppercase tracking-[0.1em] transition hover:bg-[#cab245]">
                Lancer investissement
              </Link>
              <Link href="/transactions" className="block w-full rounded-3xl border border-white/10 bg-[#061346] px-6 py-4 text-white font-semibold text-center uppercase tracking-[0.1em] transition hover:bg-[#081950]">
                Nouveau dépôt
              </Link>
              <button className="w-full rounded-3xl border border-white/10 bg-[#061346] px-6 py-4 text-white font-semibold text-center uppercase tracking-[0.1em] transition hover:bg-[#081950]">
                Demander retrait
              </button>
            </div>

            <div className="mt-8 rounded-[28px] border border-white/10 bg-[#081735] p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-3">Sécurité</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>Authentification sécurisée</li>
                <li>Données chiffrées</li>
                <li>Vérification 2FA active</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
