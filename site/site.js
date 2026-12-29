/**
 * site/site.js — The Fabulous Experience Overlay Controller
 */
import { addAction, addFilter } from '../core/hooks.js';
import { configManager } from '../core/config.js';
import { themePresets } from '../core/theme.js';
import { seedFabulousExperience, buildFabulousExperienceContentSeed } from './seedFabulousExperience.js';

const CORE_DEMO_PRODUCT_IDS = new Set([
  'handmade-artisan-mug',
  'sovereign-botanical-oil',
  'foundation-merch-hoodie',
  'sovereign-dev-tee',
  'architecture-starter-kit',
  'ascension-summit-pass',
  'ambient-focus-album'
]);

export async function initSiteOverlay() {
  try {
    seedFabulousExperience(configManager);
  } catch (err) {
    console.warn('[Fabulous Experience Overlay]: Initial seed skipped:', err?.message || err);
  }
  addAction('foundation_init', () => {
    try { seedFabulousExperience(configManager); } catch (_) {}
  });

  themePresets['The Fabulous Experience'] = {
    name: 'The Fabulous Experience',
    colors: {
      primary: '#C81E2B',
      primaryHover: '#E63946',
      onPrimary: '#FFFFFF',
      surface: '#131318',
      surfaceAlt: '#0E0E13',
      background: '#09090C',
      textPrimary: '#F8F6F0',
      textSecondary: '#A8A8B3',
      border: '#26242C',
      accent: '#D4AF37',
      danger: '#F87171'
    },
    typography: {
      fontFamily: "'Inter', system-ui, sans-serif",
      fontSizeBase: '16px',
      headingWeight: '800',
      primaryFont: 'Inter',
      bodyFont: 'Inter',
      accentFont: 'monospace'
    },
    layout: {
      borderRadius: '4px',
      containerMaxWidth: '1240px',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)'
    }
  };

  // Expose all Fabulous Experience sponsorships & merch cleanly via shop_catalog
  // so every item gets an automatic working /detail?id=... and /product/<id> page
  addFilter('shop_catalog', (existing) => {
    const seededMap = buildFabulousExperienceContentSeed();
    const seededProducts = Object.values(seededMap).filter((item) => item && item.type === 'product');
    const byId = new Map();
    seededProducts.forEach((p) => byId.set(p.id, p));
    (existing || []).forEach((item) => {
      if (!item?.id || CORE_DEMO_PRODUCT_IDS.has(item.id)) return;
      const base = byId.get(item.id);
      byId.set(item.id, base ? { ...base, ...item, pricing: { ...base.pricing, ...(item.pricing || {}) } } : item);
    });
    return Array.from(byId.values());
  });

  addFilter('cart_tax_config', () => ({
    rate: 0.0805,
    label: 'Estimated Tax (Scottsdale, AZ 8.05%)'
  }));

  addFilter('i18n_preserve_terms', (terms) => [
    ...(terms || []),
    'The Fabulous Experience',
    'The Fabulous Comedy Experience',
    'The Fabulous Reality Experience',
    'F.E. TV',
    'Fabulous Cuts',
    'Boris Shakarov',
    'Nick Stamos',
    'Kokora Productions',
    "Barro's Pizza",
    'Innertainment Media',
    'EarlAlex'
  ]);
}
