import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CharacterDetail from './components/CharacterDetail';
import LogViewer from './components/LogViewer';
import MapViewer from './components/MapViewer';
import ToolsIndex from './components/ToolsIndex';
import AttributeCalculator from './components/AttributeCalculator';
import Timeline from './components/Timeline';
import DistinctionsCatalog from './components/DistinctionsCatalog';
import Bestiary from './components/Bestiary';
import { campaignData } from './data/campaignData';
import { parseHash, buildHash } from './utils/deepLink';

export default function App() {
  const initialRoute = parseHash(window.location.hash);
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [activeId, setActiveId] = useState(initialRoute.id);
  const [activeSubId, setActiveSubId] = useState(initialRoute.subId);
  const [theme, setTheme] = useState('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Propagate the theme class to body for background transitions
  useEffect(() => {
    document.body.className = theme === 'dark' ? 'theme-dark' : 'theme-parchment';
  }, [theme]);

  // Synchronize state with URL hash on initial load, manual hash edits, and back/forward buttons
  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHash(window.location.hash);
      setActiveTab(parsed.tab);
      setActiveId(parsed.id);
      setActiveSubId(parsed.subId);

      const canonical = buildHash(parsed.tab, parsed.id, parsed.subId);
      if (window.location.hash && canonical && window.location.hash !== canonical) {
        window.history.replaceState(null, '', canonical);
      } else if (window.location.hash && !canonical) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`
        );
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Handle navigation requests
  const handleSelectTab = (tab, id = null, subId = null) => {
    setActiveTab(tab);
    setActiveId(id);
    setActiveSubId(subId);
    setIsMobileMenuOpen(false); // Close mobile sidebar on navigation

    const targetHash = buildHash(tab, id, subId);
    if (targetHash) {
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    } else if (window.location.hash) {
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
  };

  // Find the selected session if activeTab is 'session'
  const activeSession = activeTab === 'session' 
    ? campaignData.arcs.flatMap(arc => arc.sessions).find(s => s.id === activeId)
    : null;

  return (
    <div className="app-container">
      {/* Mobile Top Bar */}
      <div className="mobile-header">
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <div className="mobile-header-title">{campaignData.title}</div>
      </div>

      {/* Mobile Overlay Backdrop */}
      <div 
        className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Navigation Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        activeId={activeId} 
        onSelectTab={handleSelectTab}
        campaign={campaignData}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Panel Viewport */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard 
            campaign={campaignData} 
            onSelectTab={handleSelectTab} 
          />
        )}

        {activeTab === 'character' && (
          <CharacterDetail 
            charId={activeId} 
            campaign={campaignData} 
            onBack={() => handleSelectTab('dashboard', null)} 
          />
        )}

        {activeTab === 'session' && activeSession && (
          <LogViewer 
            session={activeSession} 
            theme={theme}
            onThemeChange={setTheme}
          />
        )}

        {activeTab === 'map' && (
          <MapViewer
            campaign={campaignData}
            selectedMapId={activeId}
            onSelectMap={(mapId) => handleSelectTab('map', mapId)}
          />
        )}

        {activeTab === 'timeline' && (
          <Timeline />
        )}

        {activeTab === 'bestiario' && (
          <Bestiary
            selectedThreatId={activeId}
            onSelectThreat={(threatId) => handleSelectTab('bestiario', threatId)}
            onBack={() => handleSelectTab('bestiario', null)}
          />
        )}

        {activeTab === 'tools' && (
          activeId === 'attribute-calculator' ? (
            <AttributeCalculator onBack={() => handleSelectTab('tools', null)} />
          ) : activeId === 'distinctions' ? (
            <DistinctionsCatalog
              selectedDistinctionId={activeSubId}
              onSelectDistinction={(distId) => handleSelectTab('tools', 'distinctions', distId)}
              onBack={() => handleSelectTab('tools', null)}
            />
          ) : (
            <ToolsIndex onSelectTool={(toolId) => handleSelectTab('tools', toolId)} />
          )
        )}
      </main>
    </div>
  );
}
