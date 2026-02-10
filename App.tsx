import React, { useEffect, useState } from 'react';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { WorkshopDetails } from './components/WorkshopDetails';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-black text-gray-100 transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <BackgroundEffects />
      
      <main className="relative">
        <Hero />
        <Story />
        <WorkshopDetails />
        <Pricing />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;