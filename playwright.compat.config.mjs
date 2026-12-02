import { defineConfig } from '@playwright/test';
import { compatibilityCases, compatibilityMatrix } from './tests/compatibility-contract.mjs';
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: /(?:map-search-home|guidance-connected|shared-bikes|selected-toll-station-recovery|selected-toll-journey|selected-toll-guidance|selected-toll-access|selected-toll-prepared|selected-toll-gates|selected-toll-tariffs|selected-toll-integration|selected-toll-dialog|preparation-compacte|navigation-clean|navigation-ux|navigation-android|navigation-range|navigation-stations|navigation-guidance|navigation-continuity|route-validation|dragonroute|route-variants|map-stations|prepared-trips|reading-layout|mode-access|walking|cycling|cycling-saved|transit-direct|transit-saved|transit-freshness|shared-bike-trip|shared-bike-saved|road-choices|station-window|transit-comparison|carpool|journal|station-no-path|preparation-readability|station-pages|map-list|priorities|prepared-priorities|modal-priorities|comparison-records|service-quotas|routing-quotas|mode-quotas|modal-budgets|road-mode-budgets|modal-tolls|transit-accessibility|toll-bridges|multi-stops|multi-map|multi-budget|multi-adopt|multi-timing|multi-sharing|multi-opening|multi-modes|multi-passenger-modes|passenger-access|passenger-scenarios|passenger-transit|passenger-transit-map|passenger-transit-journal|passenger-transit-accessibility)\.spec\.mjs$/,
  grep: new RegExp(`(?:${compatibilityCases.map(escape).join('|')})$`),
  timeout: 60_000, expect: { timeout: 8_000 }, globalTimeout: 2_400_000,
  retries: 0, workers: 2, fullyParallel: false,
  outputDir: 'quality/compatibility-results',
  reporter: [['list'], ['json', { outputFile: 'quality/compatibility-results.json' }],
    ['html', { outputFolder: 'quality/compatibility-report', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:4173', serviceWorkers: 'block', locale: 'fr-FR',
    timezoneId: 'Europe/Paris', trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'off' },
  webServer: { command: 'node tests/helpers/compatibility-server.mjs', url: 'http://127.0.0.1:4173/DragonRoute/', reuseExistingServer: false, timeout: 20_000 },
  projects: compatibilityMatrix.map(row => ({ name: row.name, metadata: { readingViewport: row.readingViewport },
    // Firefox has no isMobile emulation. Both engines use the same CSS viewport;
    // touch in WebKit is an additional input check, never an iPhone claim.
    use: { browserName: row.engine, viewport: row.viewport, deviceScaleFactor: 1,
      hasTouch: row.engine === 'webkit' && row.viewport.width === 390 } }))
});
