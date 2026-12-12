const illustrations = {
  "unexpected-teams-call-from-it": "teams",
  "fake-bank-fraud-hotline": "bank",
  "fake-everyday-rewards-email": "rewards",
} as const;

export function launchArtwork(slug: string): string | null {
  if (!Object.prototype.hasOwnProperty.call(illustrations, slug)) return null;
  const illustration = illustrations[slug as keyof typeof illustrations];
  return `/editorial/${illustration}.jpg`;
}
