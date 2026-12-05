import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/** Same base styles as the admin root, since portalled nodes live outside it. */
const PORTAL_CLASS = 'font-sans text-sm text-mist antialiased [color-scheme:dark]';

const PortalContext = createContext<HTMLElement | null>(null);

/**
 * Creates the container that dialogs, drawers and toasts are rendered into:
 * a direct child of <body>, so no ancestor transform or overflow can clip or
 * offset them.
 */
export function PortalHost({ children }: { children: ReactNode }) {
  const [node, setNode] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.createElement('div');
    element.dir = 'ltr';
    element.lang = 'fr';
    element.className = PORTAL_CLASS;
    element.dataset.adminPortal = '';
    document.body.appendChild(element);
    setNode(element);
    return () => element.remove();
  }, []);

  return <PortalContext value={node}>{children}</PortalContext>;
}

/** The portal container, or null before it is mounted (and during prerendering). */
export function usePortalNode(): HTMLElement | null {
  return useContext(PortalContext);
}
