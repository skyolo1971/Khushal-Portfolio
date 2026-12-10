import { useState, useEffect } from 'react';
import PillGateway from './pages/PillGateway';
import DesignPortfolio from './pages/DesignPortfolio';
import CyberPortfolio from './pages/CyberPortfolio';

const getModeFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  if (mode === 'design' || mode === 'cyber') return mode;
  return 'gateway';
};

function App() {
  const [mode, setMode] = useState(getModeFromUrl);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    const url = new URL(window.location.href);
    if (nextMode === 'gateway') {
      url.searchParams.delete('mode');
    } else {
      url.searchParams.set('mode', nextMode);
    }
    window.history.pushState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    const onPopState = () => setMode(getModeFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (mode === 'cyber') {
      document.title = 'S Khushal | Cybersecurity & CTF';
    } else if (mode === 'design') {
      document.title = 'S Khushal | Design & Full-Stack';
    } else {
      document.title = 'S Khushal | Choose Your Reality';
    }
  }, [mode]);

  if (mode === 'design') {
    return <DesignPortfolio onSwitchMode={switchMode} />;
  }

  if (mode === 'cyber') {
    return <CyberPortfolio onSwitchMode={switchMode} />;
  }

  return <PillGateway onSelectMode={switchMode} />;
}

export default App;
