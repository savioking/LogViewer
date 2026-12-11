import React from 'react';
import { timeLineData, campaignData } from '../data/timeLineData';
import CopyLinkButton from './CopyLinkButton';

const getIcon = (type) => {
  switch (type) {
    case 'global':
      return '🌍';
    case 'campanha':
      return '📜';
    case 'misc':
      return '📌';
    default:
      return '📄';
  }
};

export default function Timeline() {
  // Sort events chronologically (year, then month)
  const sortedEvents = [...timeLineData].sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return a.month - b.month;
  });

  // Group events by year
  const groupedEvents = {};
  sortedEvents.forEach(event => {
    if (!groupedEvents[event.year]) {
      groupedEvents[event.year] = [];
    }
    groupedEvents[event.year].push(event);
  });

  const getCampaignInfo = (campId) => {
    return campaignData.find(c => c.id === campId) || null;
  };

  return (
    <div className="timeline-container fade-in">
      <div className="timeline-header-fixed">
        <div
          className="dashboard-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            borderBottom: '1px solid var(--border-primary)',
            paddingBottom: '12px',
            marginBottom: '12px'
          }}
        >
          <h2 style={{ fontFamily: 'var(--font-title)', color: 'var(--text-accent)', margin: 0 }}>
            Linha do Tempo
          </h2>
          <CopyLinkButton
            tab="timeline"
            title="Copiar link para a Linha do Tempo"
          />
        </div>
      </div>

      <div className="timeline-scroll-area">
        <div className="timeline">
          <div className="timeline-line"></div>
          
          {Object.keys(groupedEvents).sort((a, b) => a - b).map(year => (
            <React.Fragment key={year}>
              {/* Year Marker */}
              <div className="timeline-year-marker">
                <span className="year-badge">{year}</span>
              </div>
              
              {/* Events for this year */}
              {groupedEvents[year].map((event, index) => {
                const isLeft = index % 2 === 0;
                const campaign = event.campId ? getCampaignInfo(event.campId) : null;
                const cardStyle = campaign ? { borderLeft: `4px solid ${campaign.color}` } : {};

                return (
                  <div key={event.id} className={`timeline-item ${isLeft ? 'left' : 'right'}`}>
                    <div className="timeline-content">
                      <div className="timeline-icon" title={event.iconType}>
                        {getIcon(event.iconType)}
                      </div>

                      <div className="timeline-card panel" style={cardStyle}>
                        <h3 className="timeline-card-title">{event.title}</h3>
                        <p className="timeline-card-desc">{event.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
