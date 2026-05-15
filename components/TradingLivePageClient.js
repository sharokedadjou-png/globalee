import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRightCircle, ShieldCheck, Sparkles, TrendingUp, Wallet, Users, Bell } from 'lucide-react';
import TradingLiveChart from './TradingLiveChart';

const demoClients = [
  {
    id: 'INV-1001',
    fullname: 'Amina Diop',
    country: 'Sénégal',
    status: 'VIP',
    photo: 'https://i.pravatar.cc/260?img=12',
    invested: 12500,
    profit: 1475,
  },
  {
    id: 'INV-1002',
    fullname: 'Lucien Kouassi',
    country: 'Côte d’Ivoire',
    status: 'Actif',
    photo: 'https://i.pravatar.cc/260?img=11',
    invested: 6200,
    profit: 820,
  },
  {
    id: 'INV-1003',
    fullname: 'Maya Nzinga',
    country: 'France',
    status: 'Actif',
    photo: 'https://i.pravatar.cc/260?img=18',
    invested: 18400,
    profit: 2840,
  },
];

const withdrawalMethods = ['Virement bancaire', 'Mobile Money', 'PayPal', 'Bitcoin', 'Ethereum'];

const initialChartData = [
  { label: '08:00', value: 60320 },
  { label: '09:00', value: 61580 },
  { label: '10:00', value: 60890 },
  { label: '11:00', value: 62230 },
  { label: '12:00', value: 63120 },
  { label: '13:00', value: 63840 },
  { label: '14:00', value: 64550 },
  { label: '15:00', value: 63910 },
  { label: '16:00', value: 65280 },
  { label: '17:00', value: 65990 },
];

export default function TradingLivePageClient() {
  const [chartData, setChartData] = useState(initialChartData);
  const [selectedPlan, setSelectedPlan] = useState('Premium');
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState(withdrawalMethods[0]);
  const [profit, setProfit] = useState(1475);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData((prev) => {
        const nextValue = Math.max(59400, Math.min(67200, prev[prev.length - 1].value + (Math.random() - 0.45) * 900));
        return [...prev.slice(1), { label: `${Number(prev[prev.length - 1].label.replace(':00', '')) + 1}:00`, value: Math.round(nextValue) }];
      });
      setLastUpdate(new Date());
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProfit((prev) => prev + (Math.random() > 0.55 ? 4 : 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const stats = useMemo(
    () => [
      { title: 'Actifs gérés', value: '$1.28M', subtitle: 'AUM total' },
      { title: 'Rendement 30j', value: '+18.6%', subtitle: 'Performance premium' },
      { title: 'Clients VIP', value: '624', subtitle: 'Clients actifs' },
    ],
    []
  );

  const planOptions = ['Starter', 'Premium', 'Elite'];

  return (
    <div className="min-h-screen bg-[#02040f] text-slate-100 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.2),transparent_36%)] blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-gradient-to-br from-sky-500/30 to-indigo-700/0 blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tr from-amber-400/20 to-transparent blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-[1700px] gap-6 px-6 py-8 lg:px-8">
        <aside className="hidden w-[320px] shrink-0 flex-col gap-6 rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:flex">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-lg shadow-sky-500/20">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Investment Hub</p>
              <h1 className="text-xl font-semibold text-white">NOVA TRADE</h1>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Overview', active: true },
              { label: 'Markets', active: false },
              { label: 'Wallets', active: false },
              { label: 'Security', active: false },
            ].map((item) => (
              <button key={item.label} className={`group flex w-full items-center gap-3 rounded-[24px] px-4 py-3 text-left text-sm font-medium transition ${item.active ? 'bg-slate-900/80 text-white shadow-[0_18px_40px_rgba(56,189,248,0.18)]' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/5 text-slate-200 transition group-hover:bg-sky-500/15 group-hover:text-sky-300">
                  <ArrowRightCircle size={18} />
                </span>
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto rounded-[28px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 text-slate-300 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Premium assets</p>
            <p className="mt-3 text-2xl font-semibold text-white">$1.28M</p>
            <p className="mt-2 text-sm text-slate-400">Performance: +14.2% 30j</p>
          </div>
        </aside>

        <main className="flex-1 space-y-6">
          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Trading Experience</p>
                  <h2 className="mt-2 text-4xl font-semibold text-white">Nouveau tableau de bord fintech</h2>
                  <p className="mt-3 max-w-2xl text-slate-400">Design premium inspiré des meilleures plateformes crypto : Binance, Bybit, TradingView.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_40px_rgba(251,191,36,0.28)] transition hover:brightness-110">Investir</button>
                  <button className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/30 hover:text-white">Explorer</button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.title} className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.18)]">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{stat.title}</p>
                    <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{stat.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Market Pulse</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Performance en direct</h3>
                  </div>
                  <span className="rounded-full bg-slate-900/70 px-4 py-2 text-sm text-amber-300">Live</span>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">BTC / USD</p>
                    <p className="mt-3 text-2xl font-semibold text-white">$64,820</p>
                    <p className="mt-2 text-sm text-emerald-300">+4.8%</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">ETH / USD</p>
                    <p className="mt-3 text-2xl font-semibold text-white">$4,320</p>
                    <p className="mt-2 text-sm text-sky-300">+3.2%</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Plans premium</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Offres VIP</h3>
                  </div>
                  <Sparkles className="h-8 w-8 text-cyan-400" />
                </div>
                <div className="mt-6 grid gap-4">
                  {planOptions.map((plan) => (
                    <button key={plan} className="group w-full rounded-[28px] border border-white/10 bg-white/5 p-5 text-left transition hover:border-cyan-300/20 hover:bg-slate-900/80">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-white">{plan}</p>
                          <p className="mt-2 text-sm text-slate-400">Accès exclusif {plan.toLowerCase()}</p>
                        </div>
                        <span className="rounded-full bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200">{plan === 'Starter' ? '$250' : plan === 'Premium' ? '$400' : '$5,000'}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[0.8fr_0.55fr]">
            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Trading Chart</p>
                  <h3 className="mt-2 text-3xl font-semibold text-white">Graphique Gold</h3>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">Mis à jour {lastUpdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              </div>

              <div className="mt-6 h-[420px] rounded-[32px] border border-white/10 bg-[#030519]/80 p-4">
                <TradingLiveChart data={chartData} />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Cours actuel', value: `$${chartData[chartData.length - 1].value.toLocaleString()}` },
                  { label: 'Volatilité', value: 'Modérée' },
                  { label: 'Trend', value: profit > 1500 ? 'Haussier' : 'Stable' },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{metric.label}</p>
                    <p className="mt-3 text-xl font-semibold text-white">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Clients</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Portefeuille</h3>
                  </div>
                  <Users className="h-7 w-7 text-cyan-400" />
                </div>
                <div className="mt-6 space-y-4">
                  {demoClients.map((clientItem) => (
                    <motion.div key={clientItem.id} whileHover={{ scale: 1.01 }} className="flex items-center gap-4 rounded-[28px] border border-white/10 bg-white/5 p-4 transition hover:border-cyan-400/20">
                      <img src={clientItem.photo} alt={clientItem.fullname} className="h-14 w-14 rounded-full border border-white/10 object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-lg font-semibold text-white">{clientItem.fullname}</p>
                        <p className="text-sm text-slate-400">{clientItem.country}</p>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">{clientItem.status}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Actions rapides</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Commandes</h3>
                  </div>
                  <Bell className="h-7 w-7 text-amber-300" />
                </div>
                <div className="mt-6 grid gap-4">
                  <button onClick={() => setShowWithdraw(true)} className="rounded-[28px] bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-4 text-left font-semibold text-slate-950 shadow-[0_18px_40px_rgba(251,191,36,0.28)] transition hover:brightness-110">Retrait immédiat</button>
                  <button className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 text-left font-semibold text-slate-200 transition hover:border-cyan-400/20 hover:bg-slate-900/80">Voir l’historique</button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <AnimatePresence>
        {showWithdraw && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6 backdrop-blur-xl">
            <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} className="w-full max-w-xl rounded-[36px] border border-white/10 bg-slate-950/90 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.5)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Retrait express</p>
                  <h3 className="mt-2 text-3xl font-semibold text-white">Retirer des fonds</h3>
                </div>
                <button onClick={() => setShowWithdraw(false)} className="rounded-full bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10">Fermer</button>
              </div>
              <div className="mt-8 grid gap-5">
                <label className="space-y-3 text-sm text-slate-300">
                  <span>Montant</span>
                  <input type="number" value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)} placeholder="Ex: 540" className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-white outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20" />
                </label>
                <label className="space-y-3 text-sm text-slate-300">
                  <span>Méthode</span>
                  <select value={withdrawMethod} onChange={(e) => setWithdrawMethod(e.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-white outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20">
                    {withdrawalMethods.map((method) => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </label>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 text-slate-300">
                  <div className="flex items-center justify-between text-sm text-slate-400">Total estimé</div>
                  <p className="mt-3 text-2xl font-semibold text-white">${withdrawAmount ? Number(withdrawAmount).toLocaleString() : '0.00'}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button onClick={handleConfirmWithdraw} className="rounded-3xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110">Confirmer</button>
                  <button onClick={() => setShowWithdraw(false)} className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-slate-200 transition hover:bg-white/10">Annuler</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
