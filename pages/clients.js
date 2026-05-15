import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

const initialClients = [
  {
    id: 'INV-1001',
    fullname: 'Amina Diop',
    country: 'Sénégal',
    phone: '+221771234567',
    email: 'amina.diop@example.com',
    status: 'Actif',
    photo: 'https://i.pravatar.cc/260?img=12',
  },
  {
    id: 'INV-1002',
    fullname: 'Lucien Kouassi',
    country: 'Côte d’Ivoire',
    phone: '+225074512389',
    email: 'lucien.k@example.com',
    status: 'Validation',
    photo: 'https://i.pravatar.cc/260?img=11',
  },
  {
    id: 'INV-1003',
    fullname: 'Mariam Tamba',
    country: 'Cameroun',
    phone: '+237650123456',
    email: 'mariam.tamba@example.com',
    status: 'En attente',
    photo: 'https://i.pravatar.cc/260?img=10',
  },
];

const countryOptions = ['Sénégal', 'Côte d’Ivoire', 'Cameroun', 'Nigéria', 'Kenya', 'Ghana'];

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useState(initialClients);
  const [selectedId, setSelectedId] = useState(initialClients[0].id);
  const [isValidating, setIsValidating] = useState(false);
  const [form, setForm] = useState({ fullname: '', country: 'Sénégal', phone: '', email: '' });
  const [message, setMessage] = useState('');

  const selectedClient = clients.find((client) => client.id === selectedId) || clients[0];

  useEffect(() => {
    if (clients.length && !selectedId) {
      setSelectedId(clients[0].id);
    }
  }, [clients, selectedId]);

  const generateId = () => `INV-${Math.floor(1000 + Math.random() * 8999)}`;

  const handleCreateClient = (event) => {
    event.preventDefault();
    if (!form.fullname || !form.phone || !form.email) {
      setMessage('Tous les champs sont requis pour enregistrer un client.');
      return;
    }

    const newClient = {
      id: generateId(),
      fullname: form.fullname,
      country: form.country,
      phone: form.phone,
      email: form.email,
      status: 'Actif',
      photo: `https://i.pravatar.cc/260?u=${encodeURIComponent(form.email)}`,
    };
    setClients([newClient, ...clients]);
    setSelectedId(newClient.id);
    setForm({ fullname: '', country: 'Sénégal', phone: '', email: '' });
    setMessage('Client enregistré avec succès.');
  };

  const handleValidate = () => {
    setIsValidating(true);
    setMessage('Validation du numéro en cours...');
    setTimeout(() => {
      setIsValidating(false);
      setMessage('Numéro validé. Redirection vers le trading live.');
      router.push(`/trading-live?client=${selectedClient.id}`);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#040a1b] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Clients</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Gestion des clients</h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Enregistrez de nouveaux clients, consultez leur fiche et préférez une validation contrôlée avant le lancement du trading.
            </p>
          </div>
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.12em] transition hover:bg-[#cab245]">
            Retour au tableau de bord
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
              <div className="grid gap-6 md:grid-cols-[320px_1fr]">
                <div className="rounded-[30px] bg-[#02113c] p-6">
                  <div className="flex flex-col items-center gap-5 text-center">
                    <img
                      src={selectedClient.photo}
                      alt={selectedClient.fullname}
                      className="h-36 w-36 rounded-[28px] object-cover border border-white/10"
                    />
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Client actif</p>
                      <h2 className="mt-3 text-3xl font-bold">{selectedClient.fullname}</h2>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 text-slate-300">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-[#07112f] p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Identifiant</p>
                      <p className="mt-3 text-xl font-semibold text-white">{selectedClient.id}</p>
                    </div>
                    <div className="rounded-3xl bg-[#07112f] p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Statut</p>
                      <p className="mt-3 text-xl font-semibold text-[#56ff9e]">{selectedClient.status}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-[#07112f] p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Pays</p>
                      <p className="mt-3 text-xl font-semibold">{selectedClient.country}</p>
                    </div>
                    <div className="rounded-3xl bg-[#07112f] p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Téléphone</p>
                      <p className="mt-3 text-xl font-semibold">{selectedClient.phone}</p>
                    </div>
                  </div>

                  <div className="rounded-[28px] bg-[#081232] p-6 border border-white/10">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">QR Code client</p>
                    <div className="mt-5 flex items-center justify-center">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(selectedClient.id)}`}
                        alt="QR Code client"
                        className="h-44 w-44 rounded-3xl bg-white p-2"
                      />
                    </div>
                  </div>

                  <div className="rounded-[28px] bg-[#081232] p-6 border border-white/10">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Code-barres</p>
                    <div className="mt-5 flex items-center justify-center">
                      <img
                        src={`https://barcode.tec-it.com/barcode.ashx?data=${selectedClient.id}&code=Code128&dpi=96`}
                        alt="Code barre client"
                        className="h-24 w-full max-w-[320px] object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={handleValidate}
                  className="rounded-3xl bg-[#d4a63a] px-6 py-4 font-semibold text-black transition hover:bg-[#c3a63d]"
                >
                  {isValidating ? 'Validation en cours...' : 'Valider le numéro'}
                </button>
                <Link href="/trading-live" className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-[#0b1538] px-6 py-4 text-center font-semibold text-white transition hover:border-[#d4a63a] hover:bg-[#111f4e]">
                  Accéder au trading live
                </Link>
              </div>

              {message && <p className="mt-5 rounded-3xl border border-white/10 bg-[#111933] p-4 text-slate-200">{message}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {clients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => setSelectedId(client.id)}
                  className={`rounded-[28px] border p-5 text-left transition hover:border-[#d4a63a] hover:bg-[#081735] ${
                    client.id === selectedId ? 'border-[#d4a63a] bg-[#081b46]' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img src={client.photo} alt={client.fullname} className="h-16 w-16 rounded-2xl object-cover" />
                    <div>
                      <p className="text-lg font-semibold text-white">{client.fullname}</p>
                      <p className="text-sm text-slate-400">{client.country}</p>
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-slate-300">
                    <p>ID client : {client.id}</p>
                    <p>Téléphone : {client.phone}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <aside className="rounded-[30px] border border-white/10 bg-[#04112f] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <h2 className="text-3xl font-bold mb-5">Nouvel enregistrement client</h2>
            <p className="text-slate-400 mb-8">
              Créez une fiche client complète avec identifiant unique et accès à la simulation.
            </p>

            <form onSubmit={handleCreateClient} className="space-y-5">
              <div>
                <label className="block text-slate-300 text-sm">Nom complet</label>
                <input
                  value={form.fullname}
                  onChange={(e) => setForm({ ...form, fullname: e.target.value })}
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                  placeholder="Nom complet"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm">Pays</label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                >
                  {countryOptions.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-300 text-sm">Numéro de téléphone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                  placeholder="+221771234567"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm">Adresse email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none focus:border-[#d4a63a]"
                  placeholder="client@example.com"
                />
              </div>
              <button type="submit" className="w-full rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.12em] transition hover:bg-[#cab245]">
                Ajouter un client
              </button>
            </form>
          </aside>
        </div>
      </div>
    </div>
  );
}
