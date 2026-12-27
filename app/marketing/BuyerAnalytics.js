'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const ID = 'G-C4F07GZEBF';
const KEY = 'ws-analytics-choice-v1';
const BUYER_PAGES = new Set(['/', '/pricing', '/about', '/project-library', '/case-studies']);
const allowed = (path) => BUYER_PAGES.has(path?.replace(/\/$/, '') || '/');
const disableKey = 'ga-disable-' + ID;
const denyAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

function cleanReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin : ''; } catch { return ''; }
}
function cleanLocation(path) {
  const location = new URL(path, 'https://worksimplr.com');
  // Only conventional campaign labels; never pass arbitrary tracking tokens or application details.
  const params = new URLSearchParams(window.location.search);
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = params.get(key);
    if (value && /^[a-zA-Z0-9_.-]{1,60}$/.test(value)) location.searchParams.set(key, value);
  }
  return location.toString();
}
function removeCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of ['', '; domain=.worksimplr.com']) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      }
    }
  }
}
function stopAnalytics() {
  window[disableKey] = true;
  if (window.gtag) window.gtag('consent', 'update', { ...denyAds, analytics_storage: 'denied' });
}
function startAnalytics(path) {
  window[disableKey] = false;
  if (!window.__wsGaReady) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ...denyAds, analytics_storage: 'denied' });
    window.gtag('consent', 'update', { ...denyAds, analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: cleanLocation(path),
      page_referrer: cleanReferrer()
    });
    const script = document.createElement('script');
    script.async = true;
    script.id = 'ws-ga4-tag';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(script);
    window.__wsGaReady = true;
  } else {
    window.gtag('consent', 'update', { ...denyAds, analytics_storage: 'granted' });
  }
}
const base = { position: 'fixed', bottom: 14, left: 14, zIndex: 1000, color: '#f6f3ec',
  fontFamily: 'DM Sans, sans-serif', background: '#0a2342', border: '1px solid #7e8997',
  borderRadius: 10, boxShadow: '0 4px 20px #0004', maxWidth: 'min(360px, calc(100vw - 28px))',
  fontSize: 13, lineHeight: 1.45 };
const button = { font: 'inherit', fontWeight: 600, padding: '8px 12px', border: '1px solid #ff8a3c',
  borderRadius: 6, color: '#f6f3ec', background: 'transparent', cursor: 'pointer' };

export default function BuyerAnalytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);
  const lastPage = useRef(null);
  const eligible = allowed(pathname);

  useEffect(() => {
    let saved;
    try { saved = localStorage.getItem(KEY); } catch {}
    setChoice(saved === 'yes' || saved === 'no' ? saved : 'unset');
  }, []);

  useEffect(() => {
    // All previews and nonmarketing routes are deliberately excluded from the live property.
    if (window.location.hostname !== 'worksimplr.com' || !eligible || choice !== 'yes') {
      stopAnalytics();
      lastPage.current = null;
      return;
    }
    startAnalytics(pathname);
    if (lastPage.current !== pathname) {
      lastPage.current = pathname;
      window.gtag('event', 'page_view', {
        page_location: cleanLocation(pathname), page_referrer: cleanReferrer(),
        page_title: document.title
      });
    }
  }, [pathname, eligible, choice]);

  // Close the analytics gate before clicking into a nonmarketing page.
  useEffect(() => {
    function guard(event) {
      const link = event.target?.closest?.('a[href]');
      if (!link) return;
      try {
        const url = new URL(link.href);
        if (url.origin === window.location.origin && !allowed(url.pathname)) stopAnalytics();
      } catch {}
    }
    document.addEventListener('click', guard, true);
    return () => document.removeEventListener('click', guard, true);
  }, []);

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch {}
    if (value === 'no') { stopAnalytics(); removeCookies(); }
    setChoice(value);
    setOpen(false);
  }
  if (!eligible || choice === null) return null;
  if (choice === 'unset' || open) return (
    <aside aria-label="Analytics preferences" data-ws-ga4={ID} style={{ ...base, padding: '13px 15px' }}>
      <strong style={{ fontSize: 14 }}>Help us improve Work Simplr</strong>
      <p style={{ margin: '5px 0 10px' }}>Optional Google Analytics helps us understand visits to our business pages. We don't use it on student application or badge pages. <a href="/privacy-policy" style={{ color: '#ffb071' }}>Privacy policy</a>.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" style={{ ...button, background: '#ff8a3c', color: '#0a2342' }} onClick={() => save('yes')}>Allow analytics</button>
        <button type="button" style={button} onClick={() => save('no')}>Decline</button>
      </div>
    </aside>
  );
  return (
    <button type="button" aria-label="Change analytics preferences" data-ws-ga4={ID}
      style={{ ...base, padding: '6px 9px', cursor: 'pointer', fontSize: 11 }} onClick={() => setOpen(true)}>Analytics choices</button>
  );
}
