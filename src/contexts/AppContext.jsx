import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [activeSection, setActiveSection] = useState('home');
  const [visitedSections, setVisitedSections] = useState(new Set(['home']));

  const markSectionVisited = (section) => {
    setVisitedSections((prev) => new Set([...prev, section]));
  };

  const value = {
    activeSection,
    setActiveSection,
    visitedSections,
    markSectionVisited
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

