import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/nav/Nav';
import Navbar from './components/navbar/Navbar';
import PortfolioPage from './components/portfoliopage/PortfolioPage';
import Footer from './components/footer/Footer';

import WhatsAppButton from './components/whatsapp/WhatsAppButton';
import { LanguageProvider } from './i18n/LanguageContext';

const App = () => {
  return (
    <LanguageProvider>
    <Router>
      <Navbar />
      <Nav />
      
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="*" element={<PortfolioPage />} />
      </Routes>
      
      <Footer />
      <WhatsAppButton />
    </Router>
    </LanguageProvider>
  );
};

export default App;