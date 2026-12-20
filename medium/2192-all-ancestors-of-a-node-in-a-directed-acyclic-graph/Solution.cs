public class Solution
{
    public IList<IList<int>> GetAncestors(int n, int[][] edges)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges) adj[e[0]].Add(e[1]);
        var result = new List<IList<int>>();
        for (int i = 0; i < n; i++) result.Add(new List<int>());
        // Start a search from each node in increasing order: every node it reaches
        // gets the start node as an ancestor, so each list comes out sorted.
        var seen = new int[n];
        Array.Fill(seen, -1); // seen[v] == src: v already reached from src
        var stack = new Stack<int>();
        for (int src = 0; src < n; src++)
        {
            seen[src] = src;
            stack.Push(src);
            while (stack.Count > 0)
            {
                int u = stack.Pop();
                foreach (int v in adj[u])
                {
                    if (seen[v] == src) continue;
                    seen[v] = src;
                    result[v].Add(src);
                    stack.Push(v);
                }
            }
        }
        return result;
    }
}
