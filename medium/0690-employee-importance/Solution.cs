// Employee (id, importance, subordinates) is LeetCode's class, shared in tools/cs/Structures.cs.
public class Solution
{
    public int GetImportance(IList<Employee> employees, int id)
    {
        var byId = employees.ToDictionary(e => e.id);
        int total = 0;
        var stack = new Stack<int>(); // iterative DFS over the subordinate tree
        stack.Push(id);
        while (stack.Count > 0)
        {
            var e = byId[stack.Pop()];
            total += e.importance;
            foreach (var s in e.subordinates) stack.Push(s);
        }
        return total;
    }
}
