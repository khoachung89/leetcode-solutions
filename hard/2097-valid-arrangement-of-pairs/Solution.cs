public class Solution
{
    public int[][] ValidArrangement(int[][] pairs)
    {
        var adj = new Dictionary<int, List<int>>();
        var balance = new Dictionary<int, int>(); // out-degree minus in-degree
        foreach (var p in pairs)
        {
            if (!adj.TryGetValue(p[0], out var list)) adj[p[0]] = list = new List<int>();
            list.Add(p[1]);
            balance[p[0]] = balance.GetValueOrDefault(p[0]) + 1;
            balance[p[1]] = balance.GetValueOrDefault(p[1]) - 1;
        }
        // an Euler path starts at the node with one more edge out than in, if there is one
        int start = pairs[0][0];
        foreach (var kv in balance)
        {
            if (kv.Value == 1) { start = kv.Key; break; }
        }
        // Hierholzer: walk unused edges; a node with none left goes to the path (reversed)
        var stack = new Stack<int>();
        stack.Push(start);
        var path = new List<int>();
        while (stack.Count > 0)
        {
            int u = stack.Peek();
            if (adj.TryGetValue(u, out var outs) && outs.Count > 0)
            {
                int v = outs[outs.Count - 1];
                outs.RemoveAt(outs.Count - 1);
                stack.Push(v);
            }
            else path.Add(stack.Pop());
        }
        path.Reverse();
        var result = new int[path.Count - 1][];
        for (int i = 0; i + 1 < path.Count; i++) result[i] = new[] { path[i], path[i + 1] };
        return result;
    }
}
