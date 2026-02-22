import { MarketOverview } from '@/components/dashboard/market-overview';
import { ConsumerInsights } from '@/components/dashboard/consumer-insights';
import { SegmentationSTP } from '@/components/dashboard/segmentation-stp';
import { PositioningMap } from '@/components/dashboard/positioning-map';
import { PricingStrategy } from '@/components/dashboard/pricing-strategy';
import { StrategyGrid4Ps } from '@/components/dashboard/strategy-grid-4ps';
import { GSTICPanel } from '@/components/dashboard/gstic-panel';
import { Header } from '@/components/dashboard/header';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        <section id="market-problem">
          <MarketOverview />
        </section>
        
        <section id="consumer-insights">
          <ConsumerInsights />
        </section>

        <section id="segmentation">
          <SegmentationSTP />
        </section>

        <section id="positioning">
          <PositioningMap />
        </section>

        <section id="pricing">
          <PricingStrategy />
        </section>

        <section id="strategy-grid">
          <StrategyGrid4Ps />
        </section>

        <section id="gstic">
          <GSTICPanel />
        </section>
      </main>
      
      <footer className="border-t bg-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          Nestle ProActive Strategy Dashboard • Confidential Executive Summary • MBA-2024
        </div>
      </footer>
    </div>
  );
}