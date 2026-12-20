/**
 * @param {number[][]} routes
 * @param {number} source
 * @param {number} target
 * @return {number}
 */
var numBusesToDestination = function (routes, source, target) {
  if (source === target) return 0;
  // stop -> list of routes (buses) that serve it
  const busesAt = new Map();
  routes.forEach((route, bus) => {
    for (const stop of route) {
      if (!busesAt.has(stop)) busesAt.set(stop, []);
      busesAt.get(stop).push(bus);
    }
  });

  // BFS over buses: level k = buses reachable with k rides
  const usedBus = new Array(routes.length).fill(false);
  const seenStop = new Set([source]);
  let queue = [source];
  let rides = 0;
  while (queue.length) {
    rides++;
    const next = [];
    for (const stop of queue) {
      for (const bus of busesAt.get(stop) || []) {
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
};

module.exports = { numBusesToDestination };
