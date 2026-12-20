/**
 * @param {number} n
 * @param {number[][]} relations
 * @param {number[]} time
 * @return {number}
 */
function minimumTime(n, relations, time) {
  const graph = Array.from({ length: n }, () => []);
  const indegree = new Array(n).fill(0);
  for (const [prev, next] of relations) {
    graph[prev - 1].push(next - 1);
    indegree[next - 1]++;
  }

  // start[v]: earliest moment course v can begin (all prerequisites finished)
  const start = new Array(n).fill(0);
  const queue = [];
  for (let v = 0; v < n; v++) if (indegree[v] === 0) queue.push(v);
  let answer = 0;
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    const finish = start[v] + time[v];
    answer = Math.max(answer, finish);
    for (const w of graph[v]) {
      start[w] = Math.max(start[w], finish);
      if (--indegree[w] === 0) queue.push(w);
    }
  }
  return answer;
}

module.exports = { minimumTime };
