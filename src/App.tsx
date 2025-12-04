import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AerobicPage } from './pages/AerobicPage';
import { AnaerobicPage } from './pages/AnaerobicPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';

const App = () => {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={setActivePage} />;
      case 'aerobic':
        return <AerobicPage onNavigate={setActivePage} />;
      case 'anaerobic':
        return <AnaerobicPage onNavigate={setActivePage} />;
      case 'journal':
        return <JournalPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={setActivePage} />;
    }
  };

  return (
    <Layout onNavigate={setActivePage}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activePage}
          initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
          transition={{ 
            duration: 0.5, 
            ease: [0.22, 1, 0.36, 1] // Custom cubic-bezier for "cinematic" feel
          }}
          className="w-full min-h-full"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
};

export default App;
