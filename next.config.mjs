import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

export default function config(phase) {
  const development = phase === PHASE_DEVELOPMENT_SERVER;
  const settings = {
    devIndicators: false,
    productionBrowserSourceMaps: false,
  };

  if (development) {
    // Keep the existing static URLs usable with the Next development server.
    settings.rewrites = async () => [
      { source: '/index.html', destination: '/' },
      { source: '/:page.html', destination: '/:page' },
    ];
  } else {
    settings.output = 'export';
  }
  return settings;
}
