export function groupThePeople(groupSizes: number[]): number[][] {
  // One open group per size; a group is closed as soon as it reaches its size.
  const res: number[][] = [];
  const open = new Map<number, number[]>();
  groupSizes.forEach((size, person) => {
    if (!open.has(size)) open.set(size, []);
    const g = open.get(size)!;
    g.push(person);
    if (g.length === size) {
      res.push(g);
      open.set(size, []);
    }
  });
  return res;
}
