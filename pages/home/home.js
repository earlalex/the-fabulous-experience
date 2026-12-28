// pages/home/home.js — The Fabulous Experience Homepage Controller
import { toast } from '../../utils/toast.js';
import { universalCart } from '../../utils/eventCart.js';
import { initScrollReveal } from '../../utils/observer.js';
import { REALITY_SEASON_1_EPISODES, FE_SPONSOR_PACKAGES } from '../../site/seedFabulousExperience.js';

function escapeHTML(str) {
  return String(str || '').replace(/[&<>'"]/g, (t) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[t] || t));
}

export async function initHomePage() {
  // 1. Render Season 1 Reality Showcase Episodes
  const realityGrid = document.getElementById('fe-reality-episodes-grid');
  if (realityGrid) {
    realityGrid.innerHTML = REALITY_SEASON_1_EPISODES.map((ep, idx) => `
      <article class="fe-card ${idx === 0 ? 'fe-card-featured' : ''}" style="padding: 0; overflow: hidden; display: flex; flex-direction: column;">
        <div style="position: relative; aspect-ratio: 16/9; overflow: hidden; background: #000;">
          <img src="${escapeHTML(ep.poster)}" alt="${escapeHTML(ep.title)}" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 22%; display: block;" />
          <span class="fe-badge fe-badge-gold" style="position: absolute; top: 0.75rem; left: 0.75rem; background: rgba(9,9,12,0.88);">${escapeHTML(ep.episodeNum)} &bull; ${escapeHTML(ep.status)}</span>
          <span style="position: absolute; bottom: 0.75rem; right: 0.75rem; background: rgba(9,9,12,0.88); color: #F8F6F0; padding: 2px 8px; font-size: 0.74rem; font-weight: 800;">${escapeHTML(ep.duration)}</span>
        </div>
        <div style="padding: 1.35rem; display: flex; flex-direction: column; flex: 1; gap: 0.6rem;">
          <div style="font-size: 0.76rem; color: #E8C96D; font-weight: 700;">${escapeHTML(ep.producer)} &bull; ${escapeHTML(ep.host)}</div>
          <h3 style="font-size: 1.15rem; font-weight: 900; color: #F8F6F0; margin: 0;">${escapeHTML(ep.title)}</h3>
          <p style="font-size: 0.88rem; color: #A8A8B3; line-height: 1.6; margin: 0; flex: 1;">${escapeHTML(ep.description)}</p>
          <a href="/videos" class="fe-btn fe-btn-outline" style="width: 100%; padding: 0.62rem; font-size: 0.76rem;" data-link>▶ Watch in Media Hub</a>
        </div>
      </article>
    `).join('');
  }

  // 2. Render Sponsor Packages
  const sponsorsGrid = document.getElementById('fe-sponsors-grid');
  if (sponsorsGrid) {
    sponsorsGrid.innerHTML = FE_SPONSOR_PACKAGES.map((pkg, idx) => `
      <article class="fe-card ${idx === 1 ? 'fe-card-featured' : ''}" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
        <div>
          <span class="fe-badge ${idx === 2 ? 'fe-badge-gold' : ''}" style="margin-bottom: 0.75rem;">${escapeHTML(pkg.tier)}</span>
          <h3 style="font-size: 1.2rem; font-weight: 900; color: #F8F6F0; margin: 0 0 0.3rem 0;">${escapeHTML(pkg.name)}</h3>
          <div style="margin: 0.75rem 0 0.9rem 0;">
            <span style="font-size: 2rem; font-weight: 900; color: #E8C96D;">$${pkg.price}</span>
            <span style="font-size: 0.85rem; color: #A8A8B3;">${escapeHTML(pkg.billingLabel)}</span>
            <div style="font-size: 0.74rem; color: #FF858D; font-weight: 700; text-transform: uppercase; margin-top: 2px;">${escapeHTML(pkg.tagline)}</div>
          </div>
          <p style="font-size: 0.88rem; color: #B4B4C2; line-height: 1.55; margin: 0 0 1rem 0;">${escapeHTML(pkg.description)}</p>
          <ul style="list-style: none; padding: 0; margin: 0 0 1.25rem 0; display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.82rem; color: #E8E6E0;">
            ${pkg.features.map(f => `<li><span style="color: #D4AF37;">✓</span> ${escapeHTML(f)}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="fe-btn fe-btn-primary fe-add-sponsor-btn" data-id="${escapeHTML(pkg.id)}" style="width: 100%; padding: 0.72rem;">
          Reserve Sponsorship
        </button>
      </article>
    `).join('');

    sponsorsGrid.querySelectorAll('.fe-add-sponsor-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkg = FE_SPONSOR_PACKAGES.find((p) => p.id === btn.dataset.id);
        if (!pkg) return;
        universalCart.addItem(null, 'sponsorship', pkg.id, 1, pkg.price, `Fabulous Experience Sponsor: ${pkg.name}`);
        toast.success(`Added "${pkg.name}" ($${pkg.price}) to cart for Stripe checkout!`);
      });
    });
  }

  // 3. Quick Free RSVP & Show Support Donation CTAs
  document.querySelectorAll('.fe-quick-ticket').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tier === 'donate') {
        universalCart.addItem('fe-comedy-friday-1', 'ticket', 'fe-comedy-friday-1-donation-10', 1, 10, 'The Fabulous Comedy Experience — Community Supporter Donation ($10)');
        toast.success('Thank you! $10 Show Support Donation added to cart.');
      } else {
        universalCart.addItem('fe-comedy-friday-1', 'ticket', 'fe-comedy-friday-1-free-rsvp', 1, 0, 'The Fabulous Comedy Experience — FREE Friday Open-Mic RSVP ($0)');
        toast.success('FREE Friday Comedy RSVP ($0) added! Doors & sign-ups at 7:30 PM, show 8–10 PM.');
      }
    });
  });

  try { initScrollReveal(); } catch (_) {}
}
