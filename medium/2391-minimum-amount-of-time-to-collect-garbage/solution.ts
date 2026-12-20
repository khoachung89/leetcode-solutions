export function garbageCollection(garbage: string[], travel: number[]): number {
  let total = 0;
  const last: Record<string, number> = { M: 0, P: 0, G: 0 }; // last house index holding each kind
  garbage.forEach((house, i) => {
    total += house.length; // one minute per unit of garbage
    for (const kind of house) last[kind] = i;
  });
  // prefix[i] = minutes to drive from house 0 to house i
  const prefix: number[] = new Array(garbage.length).fill(0);
  for (let i = 0; i < travel.length; i++) prefix[i + 1] = prefix[i] + travel[i];
  for (const i of Object.values(last)) total += prefix[i];
  return total;
}
