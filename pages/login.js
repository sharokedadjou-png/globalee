import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Veuillez renseigner votre email et votre mot de passe.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,26,64,0.9),_transparent_40%),linear-gradient(180deg,#020713_0%,#050d1e_100%)] text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-12 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_30px_120px_rgba(0,0,0,0.35)] p-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-[#0f1e4f] via-[#132b7f] to-[#081729] shadow-[0_30px_80px_rgba(18,34,85,0.35)]">
              <span className="text-3xl font-black tracking-[0.3em]">GI</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Plateforme de simulation professionnelle</p>
              <h1 className="text-5xl font-black leading-tight">Connexion administrateur</h1>
            </div>
          </div>

          <div className="space-y-4 text-slate-300">
            <p>
              Entrez vos identifiants pour accéder au tableau de bord de suivi, clients,
              investissements et trading live.
            </p>
            <p className="text-sm text-slate-500">
              Utilisez le compte de démonstration : <strong>admin@investii.com</strong> / <strong>Demo1234</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
              <p className="text-slate-400 uppercase text-xs tracking-[0.25em]">Total clients</p>
              <p className="mt-4 text-4xl font-bold text-[#d4a63a]">128</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
              <p className="text-slate-400 uppercase text-xs tracking-[0.25em]">Investissements actifs</p>
              <p className="mt-4 text-4xl font-bold text-[#56ff9e]">42</p>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] bg-slate-950/95 border border-white/10 p-10 shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">Accès sécurisé</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block">
              <span className="text-slate-300">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none transition focus:border-[#d4a63a]"
                placeholder="admin@investii.com"
              />
            </label>

            <label className="block">
              <span className="text-slate-300">Mot de passe</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-[#081429] px-5 py-4 text-white outline-none transition focus:border-[#d4a63a]"
                placeholder="••••••••"
              />
            </label>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.1em] transition hover:bg-[#c5a13a]"
              disabled={loading}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-8 text-slate-500 text-sm space-y-3">
            <p className="text-slate-400">Accédez en toute confiance à votre plateforme.</p>
            <p>
              Pour toute question, rendez-vous sur{' '}
              <Link href="/" className="text-[#d4a63a] hover:text-[#ffe07a]">
                page d'accueil
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
