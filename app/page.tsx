import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Features from '@/components/sections/Features';
import HowToUse from '@/components/sections/HowToUse';
import Partners from '@/components/sections/Partners';
import FAQ from '@/components/sections/FAQ';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <About />
      <Features />
      <HowToUse />
      <Partners />
      <FAQ />
      <Footer />
    </main>
  );
}