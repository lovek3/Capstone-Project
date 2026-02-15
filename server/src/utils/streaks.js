function computeStreaks(doneDates) {
  const set = new Set(doneDates);
  const today = new Date();

  const toISO = (d) => {
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const da = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${da}`;
  };

  // current streak (from today backwards)
  let current = 0;
  for (let i = 0; ; i++) {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    d.setUTCDate(d.getUTCDate() - i);
    if (set.has(toISO(d))) current++;
    else break;
  }

  // best streak
  const sorted = [...set].sort(); // ISO sorts
  let best = 0;
  let run = 0;
  for (let i = 0; i < sorted.length; i++) {
    const d1 = new Date(sorted[i] + "T00:00:00Z");
    if (i === 0) {
      run = 1;
    } else {
      const d0 = new Date(sorted[i - 1] + "T00:00:00Z");
      const diffDays = (d1 - d0) / 86400000;
      run = diffDays === 1 ? run + 1 : 1;
    }
    best = Math.max(best, run);
  }

  return { current, best };
}

module.exports = { computeStreaks };
