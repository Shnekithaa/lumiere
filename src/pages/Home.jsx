import Hero from '../components/Hero';
import MarqueeStrip from '../components/MarqueeStrip';
import BentoGrid from '../components/BentoGrid';
import ProductGrid from '../components/ProductGrid';
import ParallaxSection from '../components/ParallaxSection';
import EditorialBanner from '../components/EditorialBanner';

export default function Home({ onAddToCart, onQuickView }) {
  return (
    <main>
      <Hero />
      <MarqueeStrip />
      <BentoGrid />
      <ProductGrid onAddToCart={onAddToCart} onQuickView={onQuickView} />
      <ParallaxSection />
      <EditorialBanner />
    </main>
  );
}
