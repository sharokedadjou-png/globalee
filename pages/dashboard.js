import { useState } from 'react';
import {
  Bell,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  Users,
  Shield,
  TrendingUp,
  Settings,
  CreditCard,
  Check,
  AlertCircle,
  Download,
  Plus,
  X,
} from 'lucide-react';
import jsPDF from 'jspdf';

const investmentPlans = [
  {
    name: 'Starter',
    roi: '10%',
    duration: '30 jours',
    minimum: '10,000 FCFA',
  },
  {
    name: 'Gold',
    roi: '25%',
    duration: '60 jours',
    minimum: '50,000 FCFA',
  },
  {
    name: 'VIP',
    roi: '40%',
    duration: '90 jours',
    minimum: '100,000 FCFA',
  },
];

const initialTransactions = [
  {
    title: 'Dépôt Orange Money',
    amount: '+150,000 FCFA',
    status: 'Confirmé',
  },
  {
    title: 'Investissement Gold',
    amount: '-50,000 FCFA',
    status: 'Actif',
  },
  {
    title: 'Profit Quotidien',
    amount: '+12,500 FCFA',
    status: 'Reçu',
  },
];

export default function GlobalInvestissementApp() {
  const [selectedPlan, setSelectedPlan] = useState('Gold');
  
  // État pour le formulaire de dépôt
  const [depositForm, setDepositForm] = useState({
    paymentMethod: 'Orange Money',
    amount: '',
    reference: '',
  });
  
  // État pour le formulaire de retrait
  const [withdrawForm, setWithdrawForm] = useState({
    paymentMethod: 'Orange Money',
    phone: '',
    amount: '',
  });
  
  // État pour les messages de notification
  const [notification, setNotification] = useState(null);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [transactionFilter, setTransactionFilter] = useState('all');
  const [transactionSearch, setTransactionSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    title: '',
    amount: '',
    status: 'Confirmé',
  });

  // Valider montant
  const validateAmount = (amount) => {
    return !isNaN(amount) && amount > 0;
  };

  // Valider numéro téléphone
  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{9,10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const parseAmount = (amount) => {
    if (!amount) return 0;
    return Number(amount.replace(/[^0-9-]/g, '')) || 0;
  };

  const formatCFA = (value) =>
    `${Math.abs(value).toLocaleString('fr-FR')} FCFA`;

  const filteredTransactions = transactions.filter((item) => {
    const matchesFilter =
      transactionFilter === 'all' ? true : item.status === transactionFilter;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(transactionSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleTransactions = filteredTransactions.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalDeposits = transactions.reduce(
    (sum, item) => {
      const value = parseAmount(item.amount);
      return value > 0 ? sum + value : sum;
    },
    0
  );

  const totalWithdrawals = transactions.reduce(
    (sum, item) => {
      const value = parseAmount(item.amount);
      return value < 0 ? sum + Math.abs(value) : sum;
    },
    0
  );

  const profitDaily = transactions.reduce((sum, item) => {
    if (item.title.toLowerCase().includes('profit')) {
      return sum + parseAmount(item.amount);
    }
    return sum;
  }, 0);

  const totalBalance = totalDeposits - totalWithdrawals;
  const referralCount = 3;

  // Gérer le dépôt
  const handleDeposit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!depositForm.amount || !validateAmount(depositForm.amount)) {
      showNotification('error', 'Veuillez entrer un montant valide');
      return;
    }

    if (!depositForm.reference.trim()) {
      showNotification('error', 'Veuillez entrer la référence de transaction');
      return;
    }

    // Succès
    showNotification('success', `Dépôt de ${depositForm.amount} FCFA envoyé avec succès!`);

    // Réinitialiser le formulaire
    setDepositForm({
      paymentMethod: 'Orange Money',
      amount: '',
      reference: '',
    });
  };

  // Gérer le retrait
  const handleWithdraw = (e) => {
    e.preventDefault();
    
    // Validation
    if (!withdrawForm.phone || !validatePhone(withdrawForm.phone)) {
      showNotification('error', 'Veuillez entrer un numéro de téléphone valide');
      return;
    }

    if (!withdrawForm.amount || !validateAmount(withdrawForm.amount)) {
      showNotification('error', 'Veuillez entrer un montant valide');
      return;
    }

    // Succès
    showNotification('success', `Demande de retrait de ${withdrawForm.amount} FCFA soumise!`);

    // Réinitialiser le formulaire
    setWithdrawForm({
      paymentMethod: 'Orange Money',
      phone: '',
      amount: '',
    });
  };

  const handleNewDeposit = () => {
    showNotification('success', 'Ouverture du formulaire de dépôt.');
  };

  const handleViewAllTransactions = () => {
    setTransactionFilter('all');
    showNotification('success', 'Affichage de toutes les activités récentes.');
  };

  const handleFilterTransaction = (filter) => {
    setTransactionFilter(filter);
  };

  const handleStart = () => {
    setSelectedPlan('Gold');
    showNotification('success', 'Direction le plan Gold pour commencer.');
  };

  const handleInvest = (planName) => {
    showNotification('success', `Investissement sur le plan ${planName} confirmé.`);
  };

  const exportToCSV = () => {
    const csv = [
      ['Opération', 'Statut', 'Montant'],
      ...filteredTransactions.map((t) => [t.title, t.status, t.amount]),
    ]
      .map((row) => row.join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    showNotification('success', 'Export CSV réussi.');
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text('Transactions', 10, 10);
    let y = 20;
    filteredTransactions.forEach((t) => {
      doc.text(`${t.title} - ${t.status} - ${t.amount}`, 10, y);
      y += 10;
    });
    doc.save('transactions.pdf');
    showNotification('success', 'Export PDF réussi.');
  };

  const handleAddTransaction = () => {
    if (!newTransaction.title || !newTransaction.amount) {
      showNotification('error', 'Titre et montant requis.');
      return;
    }
    setTransactions([
      ...transactions,
      { ...newTransaction, amount: `${newTransaction.amount} FCFA` },
    ]);
    setNewTransaction({ title: '', amount: '', status: 'Confirmé' });
    setShowAddModal(false);
    showNotification('success', 'Transaction ajoutée.');
  };

  const fetchTransactions = async () => {
    // Mock API call
    const mockData = [
      { title: 'Dépôt API', amount: '+200,000 FCFA', status: 'Confirmé' },
    ];
    setTransactions([...transactions, ...mockData]);
    showNotification('success', 'Données API chargées.');
  };

  // Copier lien parrainage
  const copyReferralLink = () => {
    const referralLink = 'https://globalinvest.com/ref/arthur2026';
    navigator.clipboard.writeText(referralLink);
    setCopiedToClipboard(true);
    setNotification({
      type: 'success',
      message: 'Lien copié au presse-papiers!',
    });
    setTimeout(() => setCopiedToClipboard(false), 2000);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-6 right-6 z-50 rounded-2xl p-5 flex items-center gap-3 animate-in slide-in-from-top ${
            notification.type === 'success'
              ? 'bg-green-900 border border-green-700'
              : 'bg-red-900 border border-red-700'
          }`}
        >
          {notification.type === 'success' ? (
            <Check className="w-5 h-5 text-green-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-yellow-400">
              GLOBAL INVESTISSEMENT
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Plateforme d'investissement intelligente
            </p>
          </div>

          <div className="flex items-center gap-5">
            <button
              className="relative bg-zinc-900 p-3 rounded-2xl border border-zinc-800 hover:border-yellow-400 transition"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-2">
              <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-black font-bold text-lg">
                A
              </div>

              <div>
                <p className="font-semibold">Arthur Admin</p>
                <p className="text-zinc-400 text-sm">Compte VIP</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-72 bg-zinc-950 border-r border-zinc-800 min-h-screen p-6">
          <nav className="space-y-3">
            {[
              {
                icon: <TrendingUp className="w-5 h-5" />,
                label: 'Dashboard',
              },
              {
                icon: <Wallet className="w-5 h-5" />,
                label: 'Portefeuille',
              },
              {
                icon: <ArrowDownCircle className="w-5 h-5" />,
                label: 'Dépôts',
              },
              {
                icon: <ArrowUpCircle className="w-5 h-5" />,
                label: 'Retraits',
              },
              {
                icon: <CreditCard className="w-5 h-5" />,
                label: 'Investissements',
              },
              {
                icon: <Users className="w-5 h-5" />,
                label: 'Parrainage',
              },
              {
                icon: <Shield className="w-5 h-5" />,
                label: 'Sécurité',
              },
              {
                icon: <Settings className="w-5 h-5" />,
                label: 'Paramètres',
              },
            ].map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 bg-zinc-900 hover:bg-yellow-500 hover:text-black transition p-4 rounded-2xl border border-zinc-800"
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 lg:p-10">
          {/* Hero */}
          <section className="bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-[30px] text-black p-8 mb-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="uppercase tracking-widest font-semibold mb-3">
                  Bienvenue sur Global Investissement
                </p>

                <h2 className="text-5xl font-black leading-tight mb-5">
                  Investissez et faites croître votre capital.
                </h2>

                <p className="text-lg mb-8 opacity-80">
                  Contrôlez vos investissements, suivez vos profits et gérez
                  vos retraits depuis une plateforme moderne et sécurisée.
                </p>

                <div className="flex gap-4 flex-wrap">
                  <button
                  onClick={handleStart}
                  className="bg-black text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
                >
                    Commencer
                  </button>

                  <button
                    onClick={() => setSelectedPlan('Gold')}
                    className="border-2 border-black px-8 py-4 rounded-2xl font-bold hover:bg-black hover:text-white transition"
                  >
                    Voir les plans
                  </button>
                </div>
              </div>

              <div className="bg-black/20 backdrop-blur-md rounded-[30px] p-8 border border-black/20">
                <p className="text-sm font-semibold uppercase mb-2">
                  Solde Total
                </p>

                <h3 className="text-6xl font-black mb-6">
                  {formatCFA(totalBalance)}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/20 rounded-2xl p-4">
                    <p className="text-sm">Bénéfices</p>
                    <h4 className="text-2xl font-bold mt-2">0 FCFA</h4>
                  </div>

                  <div className="bg-black/20 rounded-2xl p-4">
                    <p className="text-sm">Investissements</p>
                    <h4 className="text-2xl font-bold mt-2">0 Actifs</h4>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 animate-fade-in">
            {[
              {
                title: 'Total Dépôts',
                value: formatCFA(totalDeposits),
              },
              {
                title: 'Total Retraits',
                value: formatCFA(totalWithdrawals),
              },
              {
                title: 'Profit Quotidien',
                value: formatCFA(profitDaily),
              },
              {
                title: 'Parrainages',
                value: `${referralCount} Membres`,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-zinc-900 border border-zinc-800 rounded-[28px] p-6 hover:border-yellow-400 transition hover:scale-105"
              >
                <p className="text-zinc-400 text-sm">{item.title}</p>

                <h3 className="text-3xl font-bold text-yellow-400 mt-4">
                  {item.value}
                </h3>
              </div>
            ))}
          </section>

          {/* Investment Plans */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">Plans d'investissement</h2>
                <p className="text-zinc-400 mt-2">
                  Choisissez le plan qui correspond à vos objectifs.
                </p>
              </div>

              <button
                onClick={handleNewDeposit}
                className="bg-yellow-500 text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition"
              >
                Nouveau Dépôt
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {investmentPlans.map((plan) => (
                <div
                  key={plan.name}
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`cursor-pointer rounded-[30px] p-8 transition border ${
                    selectedPlan === plan.name
                      ? 'bg-yellow-500 text-black border-yellow-400 scale-105'
                      : 'bg-zinc-900 border-zinc-800 hover:border-yellow-400'
                  }`}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-3xl font-bold">{plan.name}</h3>

                    {plan.name === 'Gold' && (
                      <div className="bg-black/20 px-4 py-2 rounded-full text-sm font-bold">
                        Populaire
                      </div>
                    )}
                  </div>

                  <h4 className="text-6xl font-black mb-4">{plan.roi}</h4>

                  <div className="space-y-3 mb-8">
                    <p>Durée : {plan.duration}</p>
                    <p>Minimum : {plan.minimum}</p>
                    <p>Retrait : Disponible</p>
                  </div>

                  <button
                    onClick={() => handleInvest(plan.name)}
                    className={`w-full py-4 rounded-2xl font-bold transition ${
                      selectedPlan === plan.name
                        ? 'bg-black text-white hover:bg-zinc-800'
                        : 'bg-yellow-500 text-black hover:bg-yellow-600'
                    }`}
                  >
                    Investir Maintenant
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile Money */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Dépôt */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-[30px] p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold">
                    Dépôt Mobile Money
                  </h2>
                  <p className="text-zinc-400 mt-2">
                    Orange Money & MTN Mobile Money
                  </p>
                </div>

                <Wallet className="w-10 h-10 text-yellow-400" />
              </div>

              <form onSubmit={handleDeposit} className="space-y-5">
                <select
                  value={depositForm.paymentMethod}
                  onChange={(e) =>
                    setDepositForm({
                      ...depositForm,
                      paymentMethod: e.target.value,
                    })
                  }
                  className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:border-yellow-400 focus:outline-none transition"
                >
                  <option>Orange Money</option>
                  <option>MTN Mobile Money</option>
                </select>

                <input
                  type="number"
                  placeholder="Montant dépôt"
                  value={depositForm.amount}
                  onChange={(e) =>
                    setDepositForm({
                      ...depositForm,
                      amount: e.target.value,
                    })
                  }
                  className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
                  min="0"
                />

                <input
                  type="text"
                  placeholder="Référence transaction"
                  value={depositForm.reference}
                  onChange={(e) =>
                    setDepositForm({
                      ...depositForm,
                      reference: e.target.value,
                    })
                  }
                  className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
                />

                <button
                  type="submit"
                  className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
                >
                  Envoyer le dépôt
                </button>
              </form>
            </div>

            {/* Retrait */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-[30px] p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold">Retrait Rapide</h2>
                  <p className="text-zinc-400 mt-2">
                    Retirez vos gains facilement.
                  </p>
                </div>

                <ArrowUpCircle className="w-10 h-10 text-yellow-400" />
              </div>

              <form onSubmit={handleWithdraw} className="space-y-5">
                <select
                  value={withdrawForm.paymentMethod}
                  onChange={(e) =>
                    setWithdrawForm({
                      ...withdrawForm,
                      paymentMethod: e.target.value,
                    })
                  }
                  className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:border-yellow-400 focus:outline-none transition"
                >
                  <option>Orange Money</option>
                  <option>MTN Mobile Money</option>
                </select>

                <input
                  type="tel"
                  placeholder="Numéro téléphone"
                  value={withdrawForm.phone}
                  onChange={(e) =>
                    setWithdrawForm({
                      ...withdrawForm,
                      phone: e.target.value,
                    })
                  }
                  className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
                />

                <input
                  type="number"
                  placeholder="Montant retrait"
                  value={withdrawForm.amount}
                  onChange={(e) =>
                    setWithdrawForm({
                      ...withdrawForm,
                      amount: e.target.value,
                    })
                  }
                  className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
                  min="0"
                />

                <button
                  type="submit"
                  className="w-full bg-red-500 text-white py-4 rounded-2xl font-bold hover:scale-[1.02] hover:bg-red-600 transition"
                >
                  Demander retrait
                </button>
              </form>
            </div>
          </section>

          {/* Transactions */}
          <section className="bg-zinc-900 border border-zinc-800 rounded-[30px] p-8 mb-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">
                  Activités Récentes
                </h2>
                <p className="text-zinc-400 mt-2">
                  Historique des transactions et investissements.
                </p>
              </div>

              <button
                onClick={handleViewAllTransactions}
                className="bg-yellow-500 text-black px-5 py-3 rounded-2xl font-bold hover:bg-yellow-600 transition hover:scale-105"
              >
                Voir Tout
              </button>
            </div>

            <div className="mb-4 grid gap-4 lg:grid-cols-[1fr_auto] items-center">
              <input
                type="text"
                value={transactionSearch}
                onChange={(e) => setTransactionSearch(e.target.value)}
                placeholder="Rechercher une transaction..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
              />

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setShowAddModal(true)}
                  className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition"
                >
                  <Plus className="w-4 h-4 inline mr-1" />
                  Ajouter
                </button>
                <button
                  onClick={exportToCSV}
                  className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 transition"
                >
                  <Download className="w-4 h-4 inline mr-1" />
                  CSV
                </button>
                <button
                  onClick={exportToPDF}
                  className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-600 transition"
                >
                  <Download className="w-4 h-4 inline mr-1" />
                  PDF
                </button>
                <button
                  onClick={fetchTransactions}
                  className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-600 transition"
                >
                  API
                </button>
                {['all', 'Confirmé', 'Actif', 'Reçu'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => handleFilterTransaction(filter)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      transactionFilter === filter
                        ? 'bg-yellow-500 text-black'
                        : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                    }`}
                  >
                    {filter === 'all' ? 'Tous' : filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-separate border-spacing-y-3">
                <thead>
                  <tr className="text-zinc-400 text-sm uppercase tracking-[0.12em]">
                    <th className="px-4 py-3">Opération</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3 text-right">Montant</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleTransactions.map((item, index) => (
                    <tr
                      key={`${item.title}-${index}`}
                      className="bg-zinc-950 border border-zinc-800 rounded-3xl"
                    >
                      <td className="px-4 py-5">
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                      </td>
                      <td className="px-4 py-5 text-zinc-400">{item.status}</td>
                      <td className="px-4 py-5 text-right text-yellow-400 font-bold">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center mt-6 gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-full disabled:opacity-50"
                >
                  Précédent
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-full ${
                      page === currentPage
                        ? 'bg-yellow-500 text-black'
                        : 'bg-zinc-800 text-zinc-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-full disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>
            )}
          </section>

          {/* Referral */}
          <section className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 rounded-[30px] p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-4xl font-black mb-4 text-yellow-400">
                  Gagnez avec le parrainage
                </h2>

                <p className="text-zinc-400 text-lg mb-6">
                  Invitez vos amis et gagnez des commissions sur leurs
                  investissements.
                </p>

                <div className="bg-black border border-zinc-700 rounded-2xl p-5 flex items-center justify-between">
                  <span className="truncate text-sm lg:text-base">
                    https://globalinvest.com/ref/arthur2026
                  </span>

                  <button
                    onClick={copyReferralLink}
                    className={`px-5 py-3 rounded-xl font-bold transition ${
                      copiedToClipboard
                        ? 'bg-green-500 text-white'
                        : 'bg-yellow-500 text-black hover:bg-yellow-600'
                    }`}
                  >
                    {copiedToClipboard ? 'Copié ✓' : 'Copier'}
                  </button>
                </div>
              </div>

              <div className="bg-black border border-zinc-800 rounded-[30px] p-8 text-center">
                <h3 className="text-6xl font-black text-yellow-400 mb-4">
                  10%
                </h3>

                <p className="text-zinc-400 text-lg mb-6">
                  Commission sur chaque investissement.
                </p>

                <button className="bg-yellow-500 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 hover:bg-yellow-600 transition">
                  Inviter Maintenant
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Modal for adding transaction */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-zinc-900 border border-zinc-800 rounded-[30px] p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Ajouter Transaction</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Titre"
                value={newTransaction.title}
                onChange={(e) =>
                  setNewTransaction({ ...newTransaction, title: e.target.value })
                }
                className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
              />
              <input
                type="number"
                placeholder="Montant (sans FCFA)"
                value={newTransaction.amount}
                onChange={(e) =>
                  setNewTransaction({ ...newTransaction, amount: e.target.value })
                }
                className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none transition"
              />
              <select
                value={newTransaction.status}
                onChange={(e) =>
                  setNewTransaction({ ...newTransaction, status: e.target.value })
                }
                className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:border-yellow-400 focus:outline-none transition"
              >
                <option>Confirmé</option>
                <option>Actif</option>
                <option>Reçu</option>
              </select>
              <button
                onClick={handleAddTransaction}
                className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
