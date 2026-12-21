import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import CharacterAvatar from './CharacterAvatar';

function getSummaryParagraphs(summary) {
  if (!summary) return [];
  if (Array.isArray(summary)) {
    return summary.filter(p => typeof p === 'string' && p.trim().length > 0);
  }
  if (typeof summary === 'string') {
    return summary
      .split(/\n\s*\n/)
      .map(p => p.trim())
      .filter(Boolean);
  }
  return [];
}

export default function Dashboard({ campaign, onSelectTab }) {
  const [selectedArc, setSelectedArc] = useState(null);

  // Compute some stats
  const totalCharacters = campaign.characters.length;
  const totalArcs = campaign.arcs.length;
  const totalSessions = campaign.arcs.reduce((acc, arc) => acc + arc.sessions.length, 0);

  // Close modal on Escape and lock body scroll while open
  useEffect(() => {
    if (!selectedArc) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedArc(null);
    };

    const mainContent = document.querySelector('.main-content');
    const previousBodyOverflow = document.body.style.overflow;
    const previousMainOverflow = mainContent ? mainContent.style.overflow : '';

    document.body.style.overflow = 'hidden';
    if (mainContent) mainContent.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      if (mainContent) mainContent.style.overflow = previousMainOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArc]);

  const selectedArcParagraphs = selectedArc ? getSummaryParagraphs(selectedArc.summary) : [];

  return (
    <div className="dashboard-container fade-in">
      {/* Campaign Welcome Banner */}
      <div className="welcome-card">
        <span className="system-badge">{campaign.system}</span>
        <h2 className="campaign-title">{campaign.title}</h2>
        <p className="campaign-description">{campaign.description}</p>
      </div>

      {/* Campaign Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">🛡️</span>
          <div className="stat-info">
            <span className="stat-value">{totalCharacters}</span>
            <span className="stat-label">Personagens</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🗺️</span>
          <div className="stat-info">
            <span className="stat-value">{totalArcs}</span>
            <span className="stat-label">Aventuras</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📜</span>
          <div className="stat-info">
            <span className="stat-value">{totalSessions}</span>
            <span className="stat-label">Sessões</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⭐</span>
          <div className="stat-info">
            <span className="stat-value">4</span>
            <span className="stat-label">Nível</span>
          </div>
        </div>
      </div>

      {/* Characters List Section */}
      <section style={{ marginTop: '20px' }}>
        <h3 
          style={{
            fontFamily: 'var(--font-title)', 
            color: 'var(--text-accent)', 
            borderBottom: '2px solid var(--border-primary)',
            paddingBottom: '8px',
            marginBottom: '16px'
          }}
        >
          Protagonistas
        </h3>
        <div className="characters-grid">
          {campaign.characters.map(char => (
            <div 
              key={char.id} 
              className="character-card"
              onClick={() => onSelectTab('character', char.id)}
            >
              <div className="character-card-header">
                <div className="character-avatar-placeholder">
                  <CharacterAvatar id={char.id} size={90} />
                </div>
              </div>
              <div className="character-card-body">
                <h4 className="char-card-name">{char.name}</h4>
                <div className="char-card-meta">
                  {char.race} • {char.class} (Nv {char.level})
                </div>
                <p className="char-card-desc">{char.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Arcs and Sessions Quick Links */}
      <section style={{ marginTop: '32px', marginBottom: '20px' }}>
        <h3 
          style={{
            fontFamily: 'var(--font-title)', 
            color: 'var(--text-accent)', 
            borderBottom: '2px solid var(--border-primary)',
            paddingBottom: '8px',
            marginBottom: '16px'
          }}
        >
          Sessões de Jogo
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {campaign.arcs.map(arc => {
            const hasSummary = getSummaryParagraphs(arc.summary).length > 0;

            return (
              <div 
                key={arc.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-secondary)',
                  borderRadius: '10px',
                  padding: '24px'
                }}
              >
                <div className="arc-card-header">
                  <h4 className="arc-card-title">{arc.title}</h4>
                  {hasSummary && (
                    <button
                      type="button"
                      className="arc-summary-btn"
                      onClick={() => setSelectedArc(arc)}
                      title="Ver resumo do arco"
                      aria-label={`Ver resumo de ${arc.title}`}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        <line x1="8" y1="7" x2="16" y2="7"></line>
                        <line x1="8" y1="11" x2="16" y2="11"></line>
                        <line x1="8" y1="15" x2="13" y2="15"></line>
                      </svg>
                    </button>
                  )}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                  {arc.description}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                  {arc.sessions.map(session => (
                    <div 
                      key={session.id}
                      style={{
                        background: 'var(--bg-app)',
                        border: '1px solid var(--border-secondary)',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        transition: 'border-color 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                      onClick={() => onSelectTab('session', session.id)}
                      className="session-quick-card"
                    >
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '4px' }}>
                          {session.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          Jogada em {session.date}
                        </div>
                      </div>
                      <span style={{ fontSize: '1.2rem', color: 'var(--text-accent)' }}>➔</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Arc Summary Modal */}
      {selectedArc && createPortal(
        <div
          className="arc-modal-overlay"
          onClick={() => setSelectedArc(null)}
          role="presentation"
        >
          <div
            className="arc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="arc-summary-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="arc-modal-header">
              <div className="arc-modal-title-group">
                <span className="arc-modal-badge">
                  Resumo do Arco • {selectedArc.sessions.length}{' '}
                  {selectedArc.sessions.length === 1 ? 'sessão' : 'sessões'}
                </span>
                <h3 id="arc-summary-modal-title" className="arc-modal-title">
                  {selectedArc.title}
                </h3>
              </div>
              <button
                type="button"
                className="arc-modal-close-btn"
                onClick={() => setSelectedArc(null)}
                aria-label="Fechar resumo"
              >
                ×
              </button>
            </div>

            <div className="arc-modal-body">
              {selectedArcParagraphs.map((paragraph, index) => (
                <p key={index} className="arc-modal-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="arc-modal-footer">
              <button
                type="button"
                className="control-btn"
                onClick={() => setSelectedArc(null)}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
