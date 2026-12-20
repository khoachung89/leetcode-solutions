function maximumEvenSplit(finalSum) {
  if (finalSum % 2 !== 0) return [];
  const parts = [];
  let next = 2;
  // take 2, 4, 6, ... while the rest can still hold the next one
  while (finalSum >= next) {
    parts.push(next);
    finalSum -= next;
    next += 2;
  }
  // the leftover is smaller than next; adding it to the largest part keeps parts distinct
  parts[parts.length - 1] += finalSum;
  return parts;
}

module.exports = { maximumEvenSplit };
