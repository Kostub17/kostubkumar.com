export interface SitePage {
  path: string;
  label: string;
}

/**
 * Every page in the header menu. On the home page these are also the rings of
 * the tunnel, in this order, nearest ring first.
 */
export const sitePages: SitePage[] = [
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/education', label: 'Education' },
  // Interests is hidden until the page is ready to ship. Uncomment to bring back its menu link and tunnel ring.
  // { path: '/interests', label: 'Interests' },
  { path: '/resume', label: 'Résumé' },
  { path: '/contact', label: 'Contact' },
];

/** Starts the tunnel fly-through to `path`. Returns false when the tunnel cannot take you there. */
export type TunnelFly = (path: string) => boolean;

/** What Root hands its pages through <Outlet context>. */
export interface RootOutletContext {
  setTunnelFly: (fly: TunnelFly | null) => void;
}
