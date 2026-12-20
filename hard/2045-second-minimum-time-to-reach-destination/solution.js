/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} time
 * @param {number} change
 * @return {number}
 */
function secondMinimum(n, edges, time, change) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  // Every edge costs the same, so the second fastest trip is the one with the
  // second smallest number of edges. BFS keeps the two smallest distinct counts.
  const first = new Array(n + 1).fill(Infinity);
  const second = new Array(n + 1).fill(Infinity);
  first[1] = 0;
  const queue = [[1, 0]];
  for (let head = 0; head < queue.length; head++) {
    const [node, steps] = queue[head];
    const nxt = steps + 1;
    for (const v of graph[node]) {
      if (nxt < first[v]) {
        first[v] = nxt;
        queue.push([v, nxt]);
      } else if (first[v] < nxt && nxt < second[v]) {
        second[v] = nxt;
        queue.push([v, nxt]);
      }
    }
  }

  // Replay the trip: wait for green whenever we stand at a red light.
  let t = 0;
  for (let i = 0; i < second[n]; i++) {
    if (Math.floor(t / change) % 2 === 1) t = (Math.floor(t / change) + 1) * change;
    t += time;
  }
  return t;
}

module.exports = { secondMinimum };
