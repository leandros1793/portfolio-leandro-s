import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/nav/Nav';
import Navbar from './components/navbar/Navbar';
import PortfolioPage from './components/portfoliopage/PortfolioPage';
import Footer from './components/footer/Footer';
import Auditor from './components/auditor/Auditor';
import CaseRemates from './components/casestudy/CaseRemates';

import WhatsAppButton from './components/whatsapp/WhatsAppButton';
import ChatWidget from './components/chat/ChatWidget';
import { LanguageProvider } from './i18n/LanguageContext';

const App = () => {
  return (
    <LanguageProvider>
    <Router>
      <Navbar />
      <Nav />
      
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/auditor" element={<Auditor />} />
        <Route path="/casos/remates-del-uruguay" element={<CaseRemates />} />
        <Route path="*" element={<PortfolioPage />} />
      </Routes>
      
      <Footer />
      <WhatsAppButton />
      <ChatWidget />
    </Router>
    </LanguageProvider>
  );
};

export default App;