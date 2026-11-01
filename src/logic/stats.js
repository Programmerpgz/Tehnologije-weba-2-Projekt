// Izračuni i grupiranje pomoću reduce i filter.

// Broji zapise po ključu: countBy(kandidati, k => k.categoryCode) -> { B: 20, A: 5 }
export const countBy = (items, getKey) =>
  items.reduce((counts, item) => {
    const key = getKey(item)
    return { ...counts, [key]: (counts[key] ?? 0) + 1 }
  }, {})

export const summarizeCandidates = (candidates) => ({
  total: candidates.length,
  theoryPassed: candidates.filter((candidate) => candidate.theoryPassed).length,
  byCategory: countBy(candidates, (candidate) => candidate.categoryCode),
})
