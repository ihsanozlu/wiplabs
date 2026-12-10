// Pulls live metadata from the public App Store lookup API at build time,
// so version numbers, icons and ratings on the site can't drift from the store.
// On any failure the values hand-written in apps.js are kept and the build continues.

const LOOKUP_URL = 'https://itunes.apple.com/lookup';

export async function syncFromAppStore(apps, country = 'tr') {
  const ids = apps.map((a) => a.appStoreId).filter(Boolean);
  if (ids.length === 0) return;

  try {
    const res = await fetch(`${LOOKUP_URL}?id=${ids.join(',')}&country=${country}`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { results = [] } = await res.json();

    for (const r of results) {
      const app = apps.find((a) => a.appStoreId === String(r.trackId));
      if (!app) continue;
      if (r.version) app.version = r.version;
      if (r.currentVersionReleaseDate) app.updatedAt = r.currentVersionReleaseDate.slice(0, 10);
      if (r.artworkUrl100) app.appIcon = r.artworkUrl100;
      if (r.userRatingCount > 0) {
        app.rating = {
          value: Math.round(r.averageUserRating * 10) / 10,
          count: r.userRatingCount,
        };
      }
    }
  } catch (err) {
    console.warn(`[apps] App Store sync failed, using values from apps.js: ${err.message}`);
  }
}

export function formatUpdated(date, locale = 'en-US') {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
