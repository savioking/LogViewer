import React, { useState, useEffect } from 'react';
import { TransformWrapper, TransformComponent, KeepScale } from 'react-zoom-pan-pinch';
import fallbackDeheon from '../data/map/deheon.jpg';
import CopyLinkButton from './CopyLinkButton';

// Dynamic image resolver for maps in ../data/map/
const mapImages = import.meta.glob('../data/map/*.{png,jpg,jpeg,svg,webp,gif}', {
  eager: true,
  import: 'default',
});

function resolveMapImage(imageRef) {
  if (!imageRef) return null;
  if (typeof imageRef === 'string') {
    if (
      imageRef.startsWith('http://') ||
      imageRef.startsWith('https://') ||
      imageRef.startsWith('data:') ||
      imageRef.startsWith('blob:')
    ) {
      return imageRef;
    }
    for (const path in mapImages) {
      if (path.endsWith(`/${imageRef}`) || path.endsWith(imageRef)) {
        return mapImages[path];
      }
    }
  }
  return imageRef;
}

export default function MapViewer({ campaign, selectedMapId, onSelectMap }) {
  // Normalize maps list
  const maps =
    campaign?.maps && campaign.maps.length > 0
      ? campaign.maps
      : [
          {
            id: 'deheon',
            title: 'Reino de Deheon',
            description: 'Arraste para mover, use o scroll para aplicar zoom.',
            image: fallbackDeheon,
            points: campaign?.mapPoints || [],
          },
        ];

  const defaultMapId = maps[0]?.id || 'deheon';
  const [activeMapId, setActiveMapId] = useState(selectedMapId || defaultMapId);
  const [activePoint, setActivePoint] = useState(null);

  useEffect(() => {
    if (selectedMapId && maps.some((m) => m.id === selectedMapId)) {
      setActiveMapId(selectedMapId);
    } else if (!selectedMapId) {
      setActiveMapId(defaultMapId);
    }
  }, [selectedMapId, defaultMapId]);

  // Get current active map
  const currentMap = maps.find((m) => m.id === activeMapId) || maps[0];
  const points = currentMap?.points || [];
  const mapImageSrc =
    resolveMapImage(currentMap?.image) || (currentMap?.id === 'deheon' ? fallbackDeheon : null);

  const handleSelectMap = (mapId) => {
    if (mapId !== activeMapId) {
      setActiveMapId(mapId);
      setActivePoint(null);
    }
    if (onSelectMap) {
      onSelectMap(mapId);
    }
  };

  const activePointData = points.find((p) => p.id === activePoint);

  return (
    <div className="map-viewer-container">
      {/* Top Tab Bar for multiple maps */}
      {maps.length > 1 && (
        <div className="map-tabs-container" role="tablist" aria-label="Seleção de Mapas">
          {maps.map((mapItem) => {
            const isSelected = activeMapId === mapItem.id;
            return (
              <button
                key={mapItem.id}
                role="tab"
                aria-selected={isSelected}
                className={`map-tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => handleSelectMap(mapItem.id)}
              >
                <span>{mapItem.title || mapItem.name || 'Mapa'}</span>
                {mapItem.points && mapItem.points.length > 0 && (
                  <span className="map-tab-count">{mapItem.points.length}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Map Header with title and description */}
      <div className="map-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <h2>{currentMap?.title || currentMap?.name || 'Mapa de Campanha'}</h2>
          <CopyLinkButton
            tab="map"
            id={currentMap?.id}
            title={`Copiar link para o mapa ${currentMap?.title || ''}`}
          />
        </div>
        {currentMap?.description && (
          <p className="map-header-description">{currentMap.description}</p>
        )}
        <p className="map-header-hint">Arraste para mover, use o scroll para aplicar zoom.</p>
      </div>

      <div className="map-wrapper">
        <TransformWrapper
          key={currentMap.id}
          initialScale={1}
          minScale={0.5}
          maxScale={4}
          centerOnInit={true}
          limitToBounds={false}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="map-controls">
                <button onClick={() => zoomIn()} title="Aumentar Zoom">
                  +
                </button>
                <button onClick={() => zoomOut()} title="Diminuir Zoom">
                  -
                </button>
                <button onClick={() => resetTransform()} title="Redefinir Visão">
                  Reset
                </button>
              </div>

              <TransformComponent
                wrapperClass="map-transform-wrapper"
                contentClass="map-transform-content"
              >
                <div className="map-image-container">
                  {mapImageSrc ? (
                    <img
                      src={mapImageSrc}
                      alt={currentMap?.title || 'Mapa da Campanha'}
                      className="map-image"
                    />
                  ) : (
                    <div className="map-placeholder">
                      <div className="map-placeholder-icon">🗺️</div>
                      <h3>{currentMap?.title || 'Mapa'}</h3>
                      <p>Nenhuma imagem configurada para este mapa.</p>
                      <span className="map-placeholder-hint">
                        Adicione a imagem em <code>src/data/map/</code> e referencie no{' '}
                        <code>campaignData.js</code>.
                      </span>
                    </div>
                  )}

                  {points.map((point) => (
                    <div
                      key={point.id}
                      style={{
                        position: 'absolute',
                        left: `${point.x}%`,
                        top: `${point.y}%`,
                        zIndex: 5,
                      }}
                    >
                      <KeepScale>
                        <div
                          className={`map-marker ${activePoint === point.id ? 'active' : ''}`}
                          onClick={() => setActivePoint(activePoint === point.id ? null : point.id)}
                          title={point.title}
                        >
                          <div className="marker-pin"></div>
                        </div>
                      </KeepScale>
                    </div>
                  ))}
                </div>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>

        {/* Fixed Tooltip Info Panel */}
        <div className={`map-info-panel ${activePoint ? 'visible' : ''}`}>
          {activePointData && (
            <>
              <div className="map-info-header">
                <h4>{activePointData.title}</h4>
                <button
                  className="map-info-close-btn"
                  onClick={() => setActivePoint(null)}
                  aria-label="Fechar detalhes"
                >
                  ×
                </button>
              </div>
              <p className="map-info-desc">{activePointData.description}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
