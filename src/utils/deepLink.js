import { campaignData } from '../data/campaignData';
import { bestiarioData } from '../data/bestiarioData';
import { distincoes } from '../data/toolData';

/**
 * Normalizes a text/slug for case-insensitive and accent-insensitive comparison.
 */
export function normalizeSlug(value) {
  if (!value) return '';
  let decoded = value.toString();
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Ignore malformed URI sequences
  }
  return decoded
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/^#+|\/+$/g, '')
    .replace(/[\s_]+/g, '-');
}

const allSessions = campaignData.arcs.flatMap((arc) => arc.sessions);
const allMaps = campaignData.maps || [];

function findCharacter(token) {
  const norm = normalizeSlug(token);
  if (!norm) return null;
  return (
    campaignData.characters.find(
      (c) =>
        normalizeSlug(c.id) === norm ||
        normalizeSlug(c.name) === norm ||
        normalizeSlug(c.name.split(' ')[0]) === norm
    ) || null
  );
}

function findSession(token) {
  const norm = normalizeSlug(token);
  if (!norm) return null;

  // Direct ID match (e.g., "sessao-1", "entre-aventuras-1")
  const byId = allSessions.find((s) => normalizeSlug(s.id) === norm);
  if (byId) return byId;

  // Numeric shorthand (e.g., "1", "01", "42") -> "sessao-1", "sessao-42"
  if (/^\d+$/.test(norm)) {
    const num = parseInt(norm, 10);
    const byNum = allSessions.find((s) => s.id === `sessao-${num}`);
    if (byNum) return byNum;
  }

  // Interlude shorthands
  if (norm === '21-5' || norm === '21.5') {
    return allSessions.find((s) => s.id === 'entre-aventuras-1') || null;
  }
  if (norm === '39-5' || norm === '39.5') {
    return allSessions.find((s) => s.id === 'entre-aventuras-2') || null;
  }

  // Match by normalized session title (with or without leading number)
  return (
    allSessions.find((s) => {
      const titleSlug = normalizeSlug(s.title.replace(/\./g, ''));
      const titleWithoutNum = normalizeSlug(s.title.replace(/^\d+\.\s*/, ''));
      return titleSlug === norm || titleWithoutNum === norm;
    }) || null
  );
}

function findMap(token) {
  const norm = normalizeSlug(token);
  if (!norm) return null;
  return (
    allMaps.find(
      (m) => normalizeSlug(m.id) === norm || normalizeSlug(m.title) === norm
    ) || null
  );
}

function findThreat(token) {
  const norm = normalizeSlug(token);
  if (!norm) return null;
  return (
    bestiarioData.find(
      (t) => normalizeSlug(t.id) === norm || normalizeSlug(t.name) === norm
    ) || null
  );
}

function findDistinction(token) {
  const norm = normalizeSlug(token);
  if (!norm) return null;
  return (
    distincoes.find(
      (d) => normalizeSlug(d.id) === norm || normalizeSlug(d.name) === norm
    ) || null
  );
}

function resolveToolId(token) {
  const norm = normalizeSlug(token);
  if (
    norm === 'attribute-calculator' ||
    norm === 'calculadora' ||
    norm === 'calculadora-de-atributos' ||
    norm === 'atributos'
  ) {
    return 'attribute-calculator';
  }
  if (
    norm === 'distinctions' ||
    norm === 'distincoes' ||
    norm === 'distincao' ||
    norm === 'catalogo-de-distincoes'
  ) {
    return 'distinctions';
  }
  return null;
}

/**
 * Parses a URL hash string into application navigation state:
 * { tab, id, subId }
 */
export function parseHash(rawHash) {
  const cleaned = (rawHash || '').replace(/^#+/, '').trim();
  if (!cleaned) {
    return { tab: 'dashboard', id: null, subId: null };
  }

  const segments = cleaned
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return { tab: 'dashboard', id: null, subId: null };
  }

  const firstNorm = normalizeSlug(segments[0]);

  // 1. Hierarchical Routes (#prefix/target or #prefix/sub/target)
  if (segments.length >= 2) {
    const secondRaw = segments[1];
    const thirdRaw = segments[2] || null;

    // Character: #personagem/valkar or #character/valkar
    if (['personagem', 'personagens', 'protagonista', 'protagonistas', 'character', 'char'].includes(firstNorm)) {
      const char = findCharacter(secondRaw);
      if (char) return { tab: 'character', id: char.id, subId: null };
    }

    // Session Log: #sessao/sessao-1 or #sessao/1 or #log/42
    if (['sessao', 'sessoes', 'session', 'sessions', 'log', 'logs'].includes(firstNorm)) {
      const session = findSession(secondRaw);
      if (session) return { tab: 'session', id: session.id, subId: null };
    }

    // Map: #mapa/deheon or #mapa/base
    if (['mapa', 'mapas', 'map', 'maps'].includes(firstNorm)) {
      const map = findMap(secondRaw);
      return { tab: 'map', id: map ? map.id : null, subId: null };
    }

    // Bestiary: #bestiario/slark
    if (['bestiario', 'bestiary', 'ameaca', 'ameacas'].includes(firstNorm)) {
      const threat = findThreat(secondRaw);
      return { tab: 'bestiario', id: threat ? threat.id : null, subId: null };
    }

    // Distinctions directly: #distincoes/aeronauta-goblin
    if (['distincoes', 'distincao', 'distinctions', 'distinction', 'catalogo-de-distincoes'].includes(firstNorm)) {
      const dist = findDistinction(secondRaw);
      return { tab: 'tools', id: 'distinctions', subId: dist ? dist.id : null };
    }

    // Tools: #ferramentas/attribute-calculator or #ferramentas/distincoes/aeronauta-goblin
    if (['ferramentas', 'ferramenta', 'tools', 'tool'].includes(firstNorm)) {
      const toolId = resolveToolId(secondRaw);
      if (toolId === 'distinctions') {
        const dist = thirdRaw ? findDistinction(thirdRaw) : null;
        return { tab: 'tools', id: 'distinctions', subId: dist ? dist.id : null };
      }
      if (toolId) {
        return { tab: 'tools', id: toolId, subId: null };
      }
      // Also allow #ferramentas/aeronauta-goblin
      const distFallback = findDistinction(secondRaw);
      if (distFallback) {
        return { tab: 'tools', id: 'distinctions', subId: distFallback.id };
      }
      return { tab: 'tools', id: null, subId: null };
    }
  }

  // 2. Single-segment / Direct Shortcuts (e.g., #Valkar, #sessao-1, #deheon, #slark, #aeronauta-goblin)
  if (['dashboard', 'visao-geral', 'home', 'inicio'].includes(firstNorm)) {
    return { tab: 'dashboard', id: null, subId: null };
  }

  if (['mapa', 'mapas', 'map'].includes(firstNorm)) {
    return { tab: 'map', id: null, subId: null };
  }

  if (['linha-do-tempo', 'timeline', 'tempo', 'cronologia'].includes(firstNorm)) {
    return { tab: 'timeline', id: null, subId: null };
  }

  if (['bestiario', 'bestiary'].includes(firstNorm)) {
    return { tab: 'bestiario', id: null, subId: null };
  }

  if (['ferramentas', 'ferramenta', 'tools'].includes(firstNorm)) {
    return { tab: 'tools', id: null, subId: null };
  }

  const directTool = resolveToolId(firstNorm);
  if (directTool) {
    return { tab: 'tools', id: directTool, subId: null };
  }

  // Check Characters (#Valkar, #kaelen, #adela, etc.)
  const char = findCharacter(firstNorm);
  if (char) {
    return { tab: 'character', id: char.id, subId: null };
  }

  // Check Sessions (#sessao-1, #entre-aventuras-1, etc.)
  const session = findSession(firstNorm);
  if (session) {
    return { tab: 'session', id: session.id, subId: null };
  }

  // Check Maps (#deheon, #base)
  const map = findMap(firstNorm);
  if (map) {
    return { tab: 'map', id: map.id, subId: null };
  }

  // Check Bestiary Threats (#slark, #idolo-fullgori, #kallhast-frade, etc.)
  const threat = findThreat(firstNorm);
  if (threat) {
    return { tab: 'bestiario', id: threat.id, subId: null };
  }

  // Check Distinctions (#aeronauta-goblin, #medico-monstro, etc.)
  const dist = findDistinction(firstNorm);
  if (dist) {
    return { tab: 'tools', id: 'distinctions', subId: dist.id };
  }

  return { tab: 'dashboard', id: null, subId: null };
}

/**
 * Builds the canonical hierarchical hash string for a given state.
 */
export function buildHash(tab, id = null, subId = null) {
  switch (tab) {
    case 'character':
      return id ? `#personagem/${id}` : '';
    case 'session':
      return id ? `#sessao/${id}` : '';
    case 'map':
      return id ? `#mapa/${id}` : '#mapa';
    case 'timeline':
      return '#linha-do-tempo';
    case 'bestiario':
      return id ? `#bestiario/${id}` : '#bestiario';
    case 'tools':
      if (!id) return '#ferramentas';
      if (id === 'distinctions') {
        return subId ? `#distincoes/${subId}` : '#distincoes';
      }
      return `#ferramentas/${id}`;
    case 'dashboard':
    default:
      return '';
  }
}

/**
 * Returns the full shareable URL for a given route state or explicit hash.
 */
export function getDeepLinkUrl(tabOrHash, id = null, subId = null) {
  const hash =
    typeof tabOrHash === 'string' && tabOrHash.startsWith('#')
      ? tabOrHash
      : buildHash(tabOrHash, id, subId);
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}${hash}`;
}

/**
 * Copies the full shareable deep link URL to the user's clipboard.
 */
export async function copyDeepLinkToClipboard(tabOrHash, id = null, subId = null) {
  const fullUrl = getDeepLinkUrl(tabOrHash, id, subId);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(fullUrl);
    return fullUrl;
  }
  // Fallback for older browsers / non-secure contexts
  const textArea = document.createElement('textarea');
  textArea.value = fullUrl;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand('copy');
  document.body.removeChild(textArea);
  return fullUrl;
}
