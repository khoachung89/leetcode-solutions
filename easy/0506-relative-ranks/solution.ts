export function findRelativeRanks(score: number[]): string[] {
  const medals = ["Gold Medal", "Silver Medal", "Bronze Medal"];
  // Athlete indices from highest score to lowest; position in this order is the place.
  const order = score.map((_, i) => i).sort((a, b) => score[b] - score[a]);
  const result: string[] = new Array(score.length);
  order.forEach((i, place) => {
    result[i] = place < 3 ? medals[place] : String(place + 1);
  });
  return result;
}
