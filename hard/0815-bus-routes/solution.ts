export function numBusesToDestination(routes: number[][], source: number, target: number): number {
  if (source === target) return 0;
  // stop -> list of routes (buses) that serve it
  const busesAt = new Map<number, number[]>();
  routes.forEach((route, bus) => {
    for (const stop of route) {
      if (!busesAt.has(stop)) busesAt.set(stop, []);
      busesAt.get(stop)!.push(bus);
    }
  });

  // BFS over buses: level k = buses reachable with k rides
  const usedBus: boolean[] = new Array(routes.length).fill(false);
  const seenStop = new Set<number>([source]);
  let queue: number[] = [source];
  let rides = 0;
  while (queue.length) {
    rides++;
    const next: number[] = [];
    for (const stop of queue) {
      for (const bus of busesAt.get(stop) ?? []) {
        if (usedBus[bus]) continue;
        usedBus[bus] = true; // each route is expanded only once
        for (const nxt of routes[bus]) {
          if (nxt === target) return rides;
          if (!seenStop.has(nxt)) {
            seenStop.add(nxt);
            next.push(nxt);
          }
        }
      }
    }
    queue = next;
  }
  return -1;
}
