import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import Stats from '@/components/Stats';
import Products from '@/components/Products';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import CtaBanner from '@/components/CtaBanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <BrandStrip />
        <Stats />
        <Products />
        <WhyUs />
        <Testimonials />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
