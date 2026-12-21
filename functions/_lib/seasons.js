/* A seasonal surcharge period { id, from, to, guestType, price } must never overlap
   another period with the same guestType. Different guestTypes may freely overlap
   (e.g. an "adult" season and a "child" season covering the same summer weeks). */
export function validateSeasons(seasons) {
  if (!Array.isArray(seasons)) return false;
  for (const s of seasons) {
    if (!s || typeof s.from !== 'string' || typeof s.to !== 'string' || s.to <= s.from) return false;
    if (!['adult', 'child', 'infant'].includes(s.guestType)) return false;
    if (!(typeof s.price === 'number' && s.price >= 0)) return false;
  }
  for (let i = 0; i < seasons.length; i++) {
    for (let j = i + 1; j < seasons.length; j++) {
      const a = seasons[i], b = seasons[j];
      if (a.guestType === b.guestType && a.from < b.to && b.from < a.to) return false;
    }
  }
  return true;
}
