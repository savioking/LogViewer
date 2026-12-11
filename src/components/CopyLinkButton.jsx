import React, { useState } from 'react';
import { copyDeepLinkToClipboard } from '../utils/deepLink';

export default function CopyLinkButton({
  tab,
  id = null,
  subId = null,
  label = 'Copiar Link',
  copiedLabel = 'Link copiado!',
  compact = false,
  className = '',
  title = 'Copiar link direto para esta seção'
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await copyDeepLinkToClipboard(tab, id, subId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <button
      type="button"
      className={`copy-link-btn ${compact ? 'compact' : ''} ${copied ? 'copied' : ''} ${className}`.trim()}
      onClick={handleCopy}
      title={copied ? copiedLabel : title}
      aria-label={copied ? copiedLabel : title}
    >
      {copied ? (
        <>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          {!compact && <span>{copiedLabel}</span>}
          {compact && <span className="copy-link-tooltip">{copiedLabel}</span>}
        </>
      ) : (
        <>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
          </svg>
          {!compact && <span>{label}</span>}
        </>
      )}
    </button>
  );
}
