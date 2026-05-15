import dynamic from 'next/dynamic';

const TradingLivePageClient = dynamic(() => import('../components/TradingLivePageClient'), { ssr: false });

export default function TradingLivePage() {
  return <TradingLivePageClient />;
}
