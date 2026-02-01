
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import QualitySection from './components/QualitySection';
import ProductGrid from './components/ProductGrid';
import ContactForm from './components/ContactForm';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import { AppSection } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [showChat, setShowChat] = useState(false);

  // Smooth scroll logic for navigation
  const scrollToSection = (section: AppSection) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar 
        activeSection={activeSection} 
        onNavigate={scrollToSection} 
      />
      
      <main className="flex-grow">
        <section id={AppSection.HOME}>
          <Hero onCtaClick={() => scrollToSection(AppSection.PRODUCTS)} />
        </section>

        <section id={AppSection.ABOUT} className="bg-white">
          <Features />
        </section>

        <section id={AppSection.QUALITY} className="bg-stone-50">
          <QualitySection />
        </section>

        <section id={AppSection.PRODUCTS} className="bg-white">
          <ProductGrid />
        </section>

        <section id={AppSection.CONTACT} className="bg-stone-900">
          <ContactForm />
        </section>
      </main>

      <Footer onNavigate={scrollToSection} />

      {/* Floating Action Button for AI Assistant */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setShowChat(!showChat)}
          className="bg-green-700 hover:bg-green-800 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center"
          title="Talk to CropNex Expert"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      </div>

      {showChat && <AIAssistant onClose={() => setShowChat(false)} />}
    </div>
  );
};

export default App;
