public class Solution
{
    public IList<int> RemainingMethods(int n, int k, int[][] invocations)
    {
        var graph = new List<int>[n];
        for (int i = 0; i < n; i++) graph[i] = new List<int>();
        foreach (var e in invocations) graph[e[0]].Add(e[1]);
        // 1. Mark every method reachable from k: the suspicious group.
        var suspicious = new bool[n];
        suspicious[k] = true;
        var stack = new Stack<int>();
        stack.Push(k);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            foreach (int v in graph[u])
                if (!suspicious[v]) { suspicious[v] = true; stack.Push(v); }
        }
        // 2. If a method outside the group calls into it, nothing can be removed.
        foreach (var e in invocations)
            if (!suspicious[e[0]] && suspicious[e[1]]) return Enumerable.Range(0, n).ToList();
        var result = new List<int>();
        for (int i = 0; i < n; i++) if (!suspicious[i]) result.Add(i);
        return result;
    }
}
