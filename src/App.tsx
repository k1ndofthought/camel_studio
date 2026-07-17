import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoryAndCEO from './components/StoryAndCEO';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import OrderingSimulator from './components/OrderingSimulator';
import ProposalBuilder from './components/ProposalBuilder';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { PortfolioItem } from './types';
import { Language, TRANSLATIONS } from './translations';

export default function App() {
  const [activeLanguage, setActiveLanguage] = useState<Language>('en');
  const [preselectedItem, setPreselectedItem] = useState<PortfolioItem | null>(null);

  const t = TRANSLATIONS[activeLanguage];

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuoteWithItem = (item: PortfolioItem) => {
    setPreselectedItem(item);
    setTimeout(() => {
      handleScrollToSection('contact');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col justify-between selection:bg-stamp selection:text-paper">
      {/* Header / Navigation */}
      <Navbar 
        onServicesClick={() => handleScrollToSection('services')}
        onWorkClick={() => handleScrollToSection('portfolio')}
        onContactClick={() => handleScrollToSection('contact')}
        activeLanguage={activeLanguage}
        onChangeLanguage={setActiveLanguage}
        t={t}
      />

      <main className="flex-1">
        {/* Core Hero Section */}
        <Hero 
          onContactClick={() => handleScrollToSection('contact')}
          onWorkClick={() => handleScrollToSection('portfolio')}
          t={t}
        />

        {/* Live Interactive Simulator Demo */}
        <OrderingSimulator t={t} lang={activeLanguage} />

        {/* The Sahara Camel Story and CEO Profile Section */}
        <StoryAndCEO t={t} lang={activeLanguage} />

        {/* Core Capabilities / Services Grid */}
        <Services 
          onContactClick={() => handleScrollToSection('contact')} 
          t={t}
          lang={activeLanguage}
        />

        {/* Live Portfolio Blueprints Gallery */}
        <Portfolio 
          onQuoteWithItem={handleQuoteWithItem} 
          t={t}
          lang={activeLanguage}
        />

        {/* Local Merchant Testimonials */}
        <Testimonials 
          t={t}
          lang={activeLanguage}
        />

        {/* Outreach Builder & Configurator */}
        <ProposalBuilder 
          preselectedItem={preselectedItem} 
          onClearPreselected={() => setPreselectedItem(null)}
          t={t}
          lang={activeLanguage}
        />
      </main>

      {/* Styled Footer */}
      <Footer t={t} />
    </div>
  );
}
