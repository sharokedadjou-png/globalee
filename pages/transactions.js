import { useState } from 'react';
import Link from 'next/link';

const paymentMethods = [
  { id: 'visa', label: 'Carte Visa', logo: 'VISA' },
  { id: 'mastercard', label: 'Carte Mastercard', logo: 'MC' },
  { id: 'orange', label: 'Orange Money', logo: 'OM' },
  { id: 'mtn', label: 'MTN Mobile Money', logo: 'MTN' },
  { id: 'airtel', label: 'Airtel Money', logo: 'Airtel' },
];

const africanNetworks = [
  { country: 'Cameroun', code: '+237' },
  { country: 'Sénégal', code: '+221' },
  { country: 'Nigéria', code: '+234' },
  { country: 'Ghana', code: '+233' },
  { country: 'Kenya', code: '+254' },
];

export default function TransactionsPage() {
  const [method, setMethod] = useState('orange');
  const [country, setCountry] = useState(africanNetworks[0].country);
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [phone, setPhone] = useState('');
  const [notification, setNotification] = useState('');

  const handleTransfer = (event) => {
    event.preventDefault();
    if (!amount || !phone) {
      setNotification('Veuillez saisir un montant et un numéro valides.');
      return;
    }
    setNotification(`Transfert de ${amount} FCFA via ${paymentMethods.find((item) => item.id === method).label} bien enregistré.`);
    setAmount('');
    setPhone('');
    setReference('');
    setTimeout(() => setNotification(''), 5000);
  };

  return (
    <div className="min-h-screen bg-[#040a1b] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Transactions</p>
            <h1 className="text-4xl md:text-5xl font-bold">Paiements et transferts</h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Gérez les moyens de paiement par carte et mobile pour tous les pays d’Afrique avec suivi immédiat.
            </p>
          </div>
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.12em] transition hover:bg-[#cab245]">
            Retour au tableau de bord
          </Link>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
          <section className="rounded-[30px] border border-white/10 bg-[#04103d] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
            <div className="grid gap-6 sm:grid-cols-2">
              {paymentMethods.map((methodItem) => (
                <div key={methodItem.id} className="rounded-3xl border border-white/10 bg-[#061346] p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{methodItem.label}</p>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-3xl font-bold text-white">{methodItem.logo}</p>
                    </div>
                    <div className="rounded-3xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">Disponible</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-[32px] border border-white/10 bg-[#081743] p-8">
              <h2 className="text-3xl font-bold mb-5">Nouveaux transferts</h2>
              <form onSubmit={handleTransfer} className="space-y-5">
                <div>
                  <label className="text-sm text-slate-300">Mode de paiement</label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                  >
                    {paymentMethods.map((item) => (
                      <option key={item.id} value={item.id}>{item.label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-sm text-slate-300">Pays</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                    >
                      {africanNetworks.map((network) => (
                        <option key={network.country} value={network.country}>
                          {network.country} ({network.code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-300">Référence</label>
                    <input
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                      placeholder="Référence transaction"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-sm text-slate-300">Numéro mobile</label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                      placeholder="+237650123456"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300">Montant</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                      placeholder="Montant en FCFA"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.12em] transition hover:bg-[#cab245]"
                >
                  Faire le transfert
                </button>
              </form>
              {notification && <p className="mt-5 rounded-3xl border border-white/10 bg-[#0b1243] p-4 text-slate-200">{notification}</p>}
            </div>
          </section>

          <aside className="rounded-[30px] border border-white/10 bg-[#051543] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
            <h2 className="text-3xl font-bold mb-5">Moyens de transfert</h2>
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-[#061548] p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Carte bancaire</p>
                <p className="mt-3 text-white">Visa, Mastercard</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#061548] p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Mobile Money</p>
                <p className="mt-3 text-white">Orange Money, MTN, Airtel Money</p>
              </div>
            </div>
            <div className="mt-8 rounded-[28px] border border-white/10 bg-[#08153c] p-6">
              <p className="text-slate-400 uppercase tracking-[0.2em] text-xs">Conformité</p>
              <p className="mt-4 text-slate-300 leading-relaxed">
                Toutes les transactions sont simulées. Le système respecte la transparence et ne promet pas de gains garantis.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
