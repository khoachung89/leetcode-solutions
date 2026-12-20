// LeetCode defines Employee(id, importance, subordinates) itself.
function getImportance(employees, id) {
  const byId = new Map(employees.map((e) => [e.id, e]));
  let total = 0;
  const stack = [id]; // iterative DFS over the subordinate tree
  while (stack.length) {
    const e = byId.get(stack.pop());
    total += e.importance;
    for (const s of e.subordinates) stack.push(s);
  }
  return total;
}

module.exports = { getImportance };
