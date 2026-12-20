export function canVisitAllRooms(rooms: number[][]): boolean {
  const seen: boolean[] = new Array(rooms.length).fill(false);
  seen[0] = true;
  const stack: number[] = [0];
  let count = 1;
  while (stack.length > 0) {
    const room = stack.pop()!;
    for (const key of rooms[room]) {
      if (!seen[key]) {
        seen[key] = true;
        count++;
        stack.push(key);
      }
    }
  }
  return count === rooms.length;
}
