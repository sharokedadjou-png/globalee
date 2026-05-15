import Link from 'next/link';
import { useState } from 'react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="min-h-screen bg-[#040a1b] text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Paramètres</p>
            <h1 className="text-4xl md:text-5xl font-bold">Configuration & conformité</h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Gérez les paramètres du compte, les notifications et les règles de sécurité.
            </p>
          </div>
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-3xl bg-[#d4a63a] px-6 py-4 text-black font-semibold uppercase tracking-[0.12em] transition hover:bg-[#cab245]">
            Tableau de bord
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="rounded-[30px] border border-white/10 bg-[#04113f] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
            <div className="space-y-6">
              <div className="rounded-[28px] border border-white/10 bg-[#07174c] p-6">
                <h2 className="text-2xl font-bold">Préférences</h2>
                <div className="mt-6 space-y-5">
                  <label className="flex items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-[#081233] px-5 py-4">
                    <span>Notifications intelligentes</span>
                    <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} />
                  </label>
                  <label className="flex items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-[#081233] px-5 py-4">
                    <span>Mode sombre</span>
                    <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                  </label>
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[#07174c] p-6">
                <h2 className="text-2xl font-bold">Sécurité</h2>
                <div className="mt-6 space-y-4 text-slate-300">
                  <p>Pour une vraie plateforme financière, respectez les lois locales et affichez clairement les risques.</p>
                  <ul className="list-disc space-y-2 pl-5 text-slate-400">
                    <li>Chiffrement des données client</li>
                    <li>Validation multi-facteurs</li>
                    <li>Pas de promesses de gains garantis</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[#07174c] p-6">
                <h2 className="text-2xl font-bold">Informations légales</h2>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Cette application est une démonstration. Pour un usage réel, activez une solution de paiement officielle et vérifiez la conformité des services financiers.
                </p>
              </div>
            </div>
          </div>

          <aside className="rounded-[30px] border border-white/10 bg-[#051543] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
            <h2 className="text-3xl font-bold mb-5">Configuration rapide</h2>
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-[#061548] p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Plateforme</p>
                <p className="mt-3 text-white">Fintech simulation conforme</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#061548] p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Flux temps réel</p>
                <p className="mt-3 text-white">Trading live animé</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#061548] p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Niveaux</p>
                <p className="mt-3 text-white">Bill 1, 2 et 3 intégrés</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
