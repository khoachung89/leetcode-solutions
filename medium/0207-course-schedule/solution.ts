export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const graph: number[][] = Array.from({ length: numCourses }, () => []); // prerequisite -> courses that need it
  const indegree = new Array<number>(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    for (const nxt of graph[node]) {
      if (--indegree[nxt] === 0) queue.push(nxt);
    }
  }
  return queue.length === numCourses; // every course was dequeued once
}
