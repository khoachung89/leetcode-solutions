export function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  const graph: number[][] = Array.from({ length: numCourses }, () => []); // prerequisite -> courses that need it
  const indegree = new Array<number>(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const order: number[] = []; // doubles as the BFS queue
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) order.push(i);
  let head = 0;
  while (head < order.length) {
    const node = order[head++];
    for (const nxt of graph[node]) {
      if (--indegree[nxt] === 0) order.push(nxt);
    }
  }
  return order.length === numCourses ? order : [];
}
