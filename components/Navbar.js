import Image from "next/image";
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-8 py-6 border-b border-[#1E3A8A] bg-[#02154A] sticky top-0 z-50">

      {/* Logo */}
      <div className="flex items-center gap-4">

        <Image
          src="/logo.svg"
          alt="Global Investissement Logo"
          width={80}
          height={80}
          className="object-contain"
        />

        <div>
          <h1 className="text-3xl font-bold tracking-wide text-white">
            GLOBAL
          </h1>

          <p className="text-[#D4A63A] tracking-[4px] text-sm">
            INVESTISSEMENT
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="hidden md:flex gap-6 text-lg items-center">
        <Link href="/dashboard" className="hover:text-[#D4A63A] transition-colors">
          Dashboard
        </Link>
        <Link href="/clients" className="hover:text-[#D4A63A] transition-colors">
          Clients
        </Link>
        <Link href="/trading-live" className="hover:text-[#D4A63A] transition-colors">
          Trading Live
        </Link>
        <Link href="/transactions" className="hover:text-[#D4A63A] transition-colors">
          Transactions
        </Link>
        <Link href="/settings" className="hover:text-[#D4A63A] transition-colors">
          Paramètres
        </Link>
        <Link href="/login" className="rounded-full border border-[#D4A63A] px-5 py-2 text-sm font-semibold hover:bg-[#D4A63A] hover:text-black transition-colors">
          Connexion
        </Link>
      </nav>
    </header>
  );
}