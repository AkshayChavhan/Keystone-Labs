// Kept in its own file with no imports, because next.config.ts reads it before the app is built.

/** Short or mistyped addresses that should still open the right demo. Used by next.config.ts. */
export const DEMO_ALIASES: Record<string, string> = {
  'fast-menu': 'fastmenu',
  saakie: 'saakiebyknk',
  saakibyknk: 'saakiebyknk',
  store: 'saakiebyknk',
  'whatsapp-campaigns': 'wa-campaigns',
  whatsapp: 'wa-campaigns',
  'built-env': 'built-environment',
  builders: 'built-environment',
  'ai2-story': 'ai2story',
  kiddo: 'captain-kiddo',
};
