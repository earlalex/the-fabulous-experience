/**
 * site/preload.js — Synchronous Pre-Boot Hydrator for The Fabulous Experience
 * Obsidian, Stage Crimson & Broadcast Gold design system for Scottsdale's
 * Comedy Lounge, Reality Docu-Series & F.E. TV Network.
 */
(function hydrateFabulousExperience() {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
    const SEED_KEY = 'fabulous_experience_overlay_hydrated_v4_free_openmic';

    const FE_THEME = {
      name: 'The Fabulous Experience — Midnight Velvet & Broadcast Gold',
      colors: {
        primary: '#E61E4D',
        primaryHover: '#FF3864',
        onPrimary: '#FFFFFF',
        surface: '#160E21',
        surfaceAlt: '#100918',
        background: '#0A0610',
        textPrimary: '#FAF7F0',
        textSecondary: '#B8AFC8',
        border: '#2D213D',
        accent: '#F2BC3B',
        danger: '#F87171'
      },
      typography: {
        fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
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

    const FE_CONFIG = {
      siteTitle: 'The Fabulous Experience',
      siteTagline: 'Live Friday Stand-Up Comedy, The Fabulous Reality Experience & F.E. TV — Scottsdale, AZ.',
      logoUrl: '',
      siteLogo: null,
      navigation: [
        { label: 'Home', url: '/home', target: '_self', requiredRole: 'public' },
        { label: 'Comedy Shows', url: '/events', target: '_self', requiredRole: 'public' },
        { label: 'F.E. TV & Reality', url: '/videos', target: '_self', requiredRole: 'public' },
        { label: 'Photo Lounge', url: '/gallery', target: '_self', requiredRole: 'public' },
        { label: 'Sponsors & Merch', url: '/shop', target: '_self', requiredRole: 'public' },
        { label: 'Open Mic & Book', url: '/contact', target: '_self', requiredRole: 'public' }
      ],
      isInstalled: true,
      adminEmails: ['contact@thefabulousexperience.com'],
      socialLinks: {
        youtube: 'https://www.youtube.com/@thefabulousstudio',
        instagram: 'https://www.instagram.com/fabulouscomedyexperience/',
        website: 'https://borisshakarov.website'
      },
      chatbot: {
        enabled: true,
        name: 'Fabulous Experience Concierge',
        systemPrompt: 'You are the concierge for The Fabulous Experience in North Scottsdale (20701 N. Scottsdale Rd, Suite 103C, Scottsdale, AZ 85255; contact@thefabulousexperience.com; (480) 513-1099). Help guests RSVP for The Fabulous Comedy Experience every Friday night (18+, FREE entry & FREE open mic — complimentary pizza & drinks provided, donations welcomed! Open-mic sign-ups start at 7:30 PM MST and the live comedy show & competition runs 8:00–10:00 PM with host Nick Stamos). Every Friday features a live open-mic contest with a weekly special/secret word comedians weave into their set: 1st place wins $50 cash and 2nd & 3rd place also receive prizes. Also help guests explore The Fabulous Reality Experience docu-series hosted by Boris Shakarov ("Boris the Butcher — your Business Guru") produced with Kokora Productions, watch F.E. TV live streams (@thefabulousstudio), sign up as an open-mic comic, or book comedy/9-TV/livestream sponsorships.',
        welcomeMessage: 'Welcome to The Fabulous Experience! Every Friday is FREE stand-up & open mic (Sign-ups 7:30 PM · Show 8–10 PM, free pizza & drinks, donations welcomed, $50 1st-place prize + 2nd/3rd prizes & weekly secret word!). Stream F.E. TV & Season 1 Reality episodes or inquire about sponsoring.'
      },
      businessProfile: {
        isConfigured: true,
        legalName: 'The Fabulous Experience',
        dba: 'The Fabulous Comedy & Reality Experience / F.E. TV',
        entityType: 'llc',
        address: '20701 North Scottsdale Road, Suite 103C',
        city: 'Scottsdale',
        state: 'AZ',
        zip: '85255',
        country: 'US',
        email: 'contact@thefabulousexperience.com',
        supportEmail: 'contact@thefabulousexperience.com',
        phone: '(480) 513-1099',
        naicsCode: '711110',
        naicsDefinition: 'Live Entertainment & Media Production'
      },
      email: {
        defaultFromEmail: 'contact@thefabulousexperience.com',
        primaryProvider: 'Google Workspace',
        inboundForwardingTarget: 'contact@thefabulousexperience.com',
        isConfigured: false
      },
      google: {
        ownerEmail: 'contact@thefabulousexperience.com'
      },
      marketing: {
        gmailSender: 'contact@thefabulousexperience.com',
        defaultSenderAlias: 'The Fabulous Experience'
      },
      billingIdentity: {
        businessName: 'The Fabulous Experience',
        billingEmail: 'contact@thefabulousexperience.com',
        replyToEmail: 'contact@thefabulousexperience.com',
        senderName: 'The Fabulous Experience Billing'
      },
      features: {
        education: false,
        academy: false,
        courses: false,
        podcast: false,
        webRadioPlayer: false,
        docs: false,
        events: true,
        videoPortal: true,
        photoGallery: true,
        liveStreaming: true,
        shop: true,
        googleReviews: true,
        chatWidget: true
      }
    };

    document.documentElement.setAttribute('data-foundation-theme', 'fabulous-experience');

    if (!localStorage.getItem(SEED_KEY)) {
      localStorage.setItem('foundation_theme_config', JSON.stringify(FE_THEME));
      let existingCfg = {};
      try { existingCfg = JSON.parse(localStorage.getItem('foundation_config') || '{}'); } catch (_) {}
      const merged = {
        ...existingCfg,
        ...FE_CONFIG,
        siteLogo: null,
        navigation: FE_CONFIG.navigation,
        adminEmails: ['contact@thefabulousexperience.com'],
        email: { ...(existingCfg.email || {}), ...FE_CONFIG.email },
        google: { ...(existingCfg.google || {}), ...FE_CONFIG.google },
        marketing: { ...(existingCfg.marketing || {}), ...FE_CONFIG.marketing },
        billingIdentity: { ...(existingCfg.billingIdentity || {}), ...FE_CONFIG.billingIdentity },
        features: { ...(existingCfg.features || {}), ...FE_CONFIG.features },
        chatbot: { ...(existingCfg.chatbot || {}), ...FE_CONFIG.chatbot },
        businessProfile: { ...(existingCfg.businessProfile || {}), ...FE_CONFIG.businessProfile }
      };
      localStorage.setItem('foundation_config', JSON.stringify(merged));
      localStorage.setItem(SEED_KEY, 'true');
    }

    const params = new URLSearchParams(window.location.search || '');
    if (params.get('fresh') !== '1') {
      mountSiteBootLoader();
    }
  } catch (err) {
    console.warn('[Fabulous Experience Preload]: Hydrator warning:', err);
  }

  function mountSiteBootLoader() {
    if (typeof document === 'undefined' || document.getElementById('site-boot-loader')) return;
    document.documentElement.classList.add('site-booting');
    const styleEl = document.createElement('style');
    styleEl.id = 'site-boot-loader-style';
    styleEl.textContent = `
      html.site-booting, html.site-transitioning { background: #09090c !important; overflow: hidden !important; }
      html.site-booting > body { opacity: 0 !important; pointer-events: none !important; }
      #site-boot-loader { position: fixed; inset: 0; z-index: 2147483647; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.9rem; background: radial-gradient(circle at 50% 42%, #290c11 0%, #0e0e13 55%, #09090c 100%); color: #f8f6f0; font-family: 'Inter', system-ui, sans-serif; transition: opacity 0.3s ease, visibility 0.3s ease; }
      #site-boot-loader.is-dismissed { opacity: 0; visibility: hidden; pointer-events: none; }
      #site-boot-loader .sbl-badge { font-size: 0.72rem; font-weight: 800; letter-spacing: 0.24em; text-transform: uppercase; color: #d4af37; }
      #site-boot-loader .sbl-title { font-size: clamp(1.35rem, 3.6vw, 2rem); font-weight: 900; letter-spacing: 0.14em; text-transform: uppercase; margin: 0; }
      #site-boot-loader .sbl-track { width: 190px; height: 2px; background: rgba(248,246,240,0.14); overflow: hidden; position: relative; }
      #site-boot-loader .sbl-bar { position: absolute; inset: 0 auto 0 0; width: 45%; background: linear-gradient(90deg, transparent, #c81e2b, #d4af37, transparent); animation: fe-sweep 1.2s infinite; }
      @keyframes fe-sweep { 0% { transform: translateX(-110%); } 100% { transform: translateX(250%); } }
    `;
    (document.head || document.documentElement).appendChild(styleEl);

    const loader = document.createElement('div');
    loader.id = 'site-boot-loader';
    loader.innerHTML = `
      <span class="sbl-badge">SCOTTSDALE LIVE NETWORK &bull; F.E. TV</span>
      <div class="sbl-title">The Fabulous Experience</div>
      <div class="sbl-track"><div class="sbl-bar"></div></div>
    `;
    document.documentElement.appendChild(loader);

    let activeToken = 1;
    let shownAt = Date.now();
    let timer = null;
    const hide = ({ token = null, force = false } = {}) => {
      if (token !== null && token !== activeToken && !force) return;
      clearTimeout(timer);
      const wait = force ? 0 : Math.max(0, 180 - (Date.now() - shownAt));
      setTimeout(() => {
        document.documentElement.classList.remove('site-booting', 'site-transitioning');
        loader.classList.add('is-dismissed');
      }, wait);
    };
    window.__FOUNDATION_LOADER__ = {
      show: () => { activeToken += 1; shownAt = Date.now(); loader.classList.remove('is-dismissed'); return activeToken; },
      hide,
      getActiveToken: () => activeToken
    };
    timer = setTimeout(() => hide({ force: true }), 4500);
  }
})();
