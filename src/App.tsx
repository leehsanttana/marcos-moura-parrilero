import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ExpertiseBanner from './components/ExpertiseBanner';
import Breeds from './components/Breeds';
import Jobs from './components/Jobs';
import Contact from './components/Contact';
import useLenis from './hooks/useLenis';

function App() {
  useLenis();
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#d4af37] selection:text-black">
      <Header />
      <main>
        <Hero />
        <ExpertiseBanner />
        <About />
        <Breeds />
        <Jobs />
      </main>
      <Contact />
    </div>
  );
}

export default App;
