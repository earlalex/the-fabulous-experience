#!/usr/bin/env node
/**
 * build.mjs — The Fabulous Experience Thin Overlay Site Builder
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const SITE_ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const FOUNDATION_REPO = process.env.FOUNDATION_REPO || 'https://github.com/earlalex/foundation.git';
const FOUNDATION_REF = process.env.FOUNDATION_REF || 'main';
const IS_CI = Boolean(process.env.CI || process.env.CF_PAGES);

const localCore = process.env.FOUNDATION_LOCAL_PATH || path.resolve(SITE_ROOT, '..', 'foundation-main');
let corePath = '';
let tempDir = '';

if (!IS_CI && fs.existsSync(path.join(localCore, 'scripts', 'assemble-site.mjs'))) {
  corePath = localCore;
} else {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'foundation-bootstrap-'));
  const token = (process.env.FOUNDATION_GITHUB_TOKEN || process.env.GITHUB_TOKEN || '').trim();
  const cloneArgs = [];
  if (token && FOUNDATION_REPO.startsWith('https://github.com/')) {
    const basic = Buffer.from(`x-access-token:${token}`).toString('base64');
    cloneArgs.push('-c', `http.https://github.com/.extraheader=AUTHORIZATION: basic ${basic}`);
  }
  cloneArgs.push('clone', '--depth', '1', '--branch', FOUNDATION_REF, FOUNDATION_REPO, tempDir);
  try {
    execFileSync('git', cloneArgs, { stdio: 'inherit' });
  } catch (err) {
    console.error('[Build]: Missing FOUNDATION_GITHUB_TOKEN for core assembly.');
    process.exit(1);
  }
  corePath = tempDir;
}

const SITE_URL = process.env.SITE_CANONICAL_URL || 'https://thefabulousexperience.com';

const HEAD_INJECT_HTML = `
  <meta name="description" content="The Fabulous Experience in North Scottsdale — FREE Friday Open-Mic Stand-Up Comedy (Sign-ups 7:30 PM, Show 8–10 PM, free pizza &amp; drinks, donations welcomed, $50 1st-place cash prize), The Fabulous Reality Experience docu-series, and F.E. TV." />
  <link rel="canonical" href="${SITE_URL}/" />
  <meta property="og:title" content="The Fabulous Experience | Scottsdale Comedy Lounge, Reality Series &amp; F.E. TV" />
  <meta property="og:description" content="Where Scottsdale entrepreneurship meets stand-up comedy &amp; authentic behind-the-chair storytelling. Reserve Friday Comedy seats, stream Season 1 Reality episodes, and watch F.E. TV." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE_URL}/" />
  <meta property="og:image" content="${SITE_URL}/assets/media/comedy-crowd-inside.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="The Fabulous Experience | Scottsdale Comedy, Reality &amp; F.E. TV" />
  <meta name="twitter:description" content="Live Friday Night Stand-Up Comedy (6–10 PM), The Fabulous Reality Experience docu-series, and F.E. TV broadcasts from Grayhawk Plaza, Scottsdale." />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EntertainmentBusiness",
        "@id": "${SITE_URL}/#organization",
        "name": "The Fabulous Experience",
        "alternateName": ["The Fabulous Comedy Experience", "The Fabulous Reality Experience", "F.E. TV"],
        "url": "${SITE_URL}/",
        "email": "contact@thefabulousexperience.com",
        "telephone": "+1-480-513-1099",
        "logo": "${SITE_URL}/assets/media/fabulous-cuts-logo.png",
        "image": "${SITE_URL}/assets/media/comedy-crowd-inside.jpg",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "20701 N. Scottsdale Rd, Suite 103C",
          "addressLocality": "Scottsdale",
          "addressRegion": "AZ",
          "postalCode": "85255",
          "addressCountry": "US"
        },
        "founder": {
          "@type": "Person",
          "name": "Boris Shakarov",
          "url": "https://borisshakarov.website"
        },
        "sameAs": [
          "https://www.youtube.com/@thefabulousstudio",
          "https://www.youtube.com/@fabulousexperience-scottsdale",
          "https://www.instagram.com/fabulouscomedyexperience/",
          "https://borisshakarov.website"
        ]
      },
      {
        "@type": "ComedyEvent",
        "@id": "${SITE_URL}/#friday-comedy",
        "name": "The Fabulous Comedy Experience — Friday Night Stand-Up & Entrepreneur Networking",
        "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
        "eventStatus": "https://schema.org/EventScheduled",
        "location": {
          "@type": "Place",
          "name": "Fabulous Cuts Lounge (Grayhawk Plaza)",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "20701 N. Scottsdale Rd, Suite 103C",
            "addressLocality": "Scottsdale",
            "addressRegion": "AZ",
            "postalCode": "85255",
            "addressCountry": "US"
          }
        },
        "offers": {
          "@type": "Offer",
          "price": "0.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "${SITE_URL}/events"
        },
        "sponsor": {
          "@type": "Organization",
          "name": "Innertainment Media",
          "url": "https://innertainment.media"
        },
        "contributor": {
          "@type": "Person",
          "name": "EarlAlex",
          "url": "https://earlalex.com"
        },
        "description": "FREE Friday Night Stand-Up Comedy & Open-Mic Competition (18+): sign-ups start at 7:30 PM MST, live show 8:00–10:00 PM with complimentary pizza & drinks (donations welcomed), weekly special word challenge, $50 1st-place cash prize, and 2nd & 3rd place prizes."
      }
    ]
  }
  </script>
`;

const SEO_FALLBACK_HTML = `
  <section class="fe-ssr-fallback" style="max-width:960px;margin:0 auto;padding:4rem 1.5rem;color:#f5f5f5;">
    <h1>The Fabulous Experience — Scottsdale Comedy Lounge, Reality Series &amp; F.E. TV</h1>
    <p>Home of The Fabulous Comedy Experience (FREE Friday Open Mic — sign-ups 7:30 PM, live show 8–10 PM MST, free pizza &amp; drinks, donations welcomed, $50 1st-place cash prize + 2nd &amp; 3rd prizes &amp; weekly special word challenge), The Fabulous Reality Experience docu-series hosted by Boris Shakarov with Kokora Productions, and F.E. TV live broadcasts.</p>
    <ul>
      <li><a href="/events">FREE Friday Comedy RSVP, Contest Rules &amp; Donations</a></li>
      <li><a href="/videos">Watch The Fabulous Reality Experience &amp; F.E. TV Live Streams</a></li>
      <li><a href="/shop">Show Sponsorships, 9-TV Packages &amp; Official Merch</a></li>
      <li><a href="/contact">Open-Mic Comic Sign-Up, Guest Inquiries &amp; Sponsors</a></li>
    </ul>
  </section>
`;

try {
  const { assembleSite } = await import(pathToFileURL(path.join(corePath, 'scripts', 'assemble-site.mjs')).href);
  assembleSite({
    siteRoot: SITE_ROOT,
    outDir: path.join(SITE_ROOT, 'dist'),
    foundationRepo: FOUNDATION_REPO,
    foundationRef: FOUNDATION_REF,
    localFoundationPath: corePath,
    siteName: 'the-fabulous-experience',
    htmlTitle: 'The Fabulous Experience | Scottsdale Comedy Lounge, Reality Series & F.E. TV',
    headInjectHtml: HEAD_INJECT_HTML,
    seoFallbackHtml: SEO_FALLBACK_HTML
  });
} finally {
  if (tempDir) fs.rmSync(tempDir, { recursive: true, force: true });
}
