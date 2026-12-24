import test from 'node:test';
import assert from 'node:assert/strict';
import { filterAnalyticsEvent, isAnalyticsPage } from '../app/components/analytics-policy.mjs';

const origin = 'https://worksimplr.com';
const allowed = ['/', '/pricing', '/about', '/case-studies'];

for (const pathname of allowed) {
  test('allows and redacts ' + pathname, () => {
    assert.equal(isAnalyticsPage(origin, pathname), true);
    assert.deepEqual(
      filterAnalyticsEvent({ type: 'pageview', url: origin + pathname + '?email=private%40example.test#token' }),
      { type: 'pageview', url: origin + pathname },
    );
  });
}

const blocked = [
  '/project-library', '/project-library.html', '/students', '/admin', '/dashboard',
  '/api/projects', '/privacy-policy', '/terms', '/pricing/', '/about-us',
  '/case-studies/example', '/Pricing', '//pricing', '/pricing-extra', '/%70ricing',
];
for (const pathname of blocked) {
  test('blocks ' + pathname, () => {
    assert.equal(isAnalyticsPage(origin, pathname), false);
    assert.equal(filterAnalyticsEvent({ type: 'pageview', url: origin + pathname + '?token=private#private' }), null);
  });
}

for (const otherOrigin of [
  'https://www.worksimplr.com', 'https://worksimplr.vercel.app',
  'https://worksimplr-preview.vercel.app', 'http://worksimplr.com',
  'https://worksimplr.com:8443', 'https://worksimplr.com.example.test',
  'http://localhost:3000', 'https://example.test',
]) {
  test('blocks nonproduction origin ' + otherOrigin, () => {
    assert.equal(isAnalyticsPage(otherOrigin, '/'), false);
    assert.equal(filterAnalyticsEvent({ type: 'pageview', url: otherOrigin + '/pricing' }), null);
  });
}

test('rejects custom events, unknown types, malformed URLs and credentials', () => {
  for (const event of [
    { type: 'event', url: origin + '/about' },
    { type: 'click', url: origin + '/' },
    { type: 'pageview', url: '/pricing' },
    { type: 'pageview', url: 'not-a-url' },
    { type: 'pageview', url: 'https://user:password@worksimplr.com/pricing' },
    { type: 'pageview', url: null }, null,
  ]) {
    assert.equal(filterAnalyticsEvent(event), null);
  }
});
