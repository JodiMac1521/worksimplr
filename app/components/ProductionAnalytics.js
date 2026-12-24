'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { filterAnalyticsEvent, isAnalyticsPage } from './analytics-policy.mjs';

export default function ProductionAnalytics() {
  const pathname = usePathname();
  const [origin, setOrigin] = useState(null);

  // Avoid loading the tracking script on previews or initially excluded routes.
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  if (!isAnalyticsPage(origin, pathname)) return null;

  // Recheck every event, including those produced during client navigation.
  return <Analytics beforeSend={filterAnalyticsEvent} />;
}
