export function findRestaurant(list1: string[], list2: string[]): string[] {
  const index1 = new Map<string, number>();
  list1.forEach((s, i) => index1.set(s, i));
  let best = Infinity;
  let result: string[] = [];
  list2.forEach((s, j) => {
    const i = index1.get(s);
    if (i === undefined) return;
    if (i + j < best) {
      best = i + j; // strictly better: start a new answer list
      result = [s];
    } else if (i + j === best) {
      result.push(s); // a tie: keep both
    }
  });
  return result;
}
