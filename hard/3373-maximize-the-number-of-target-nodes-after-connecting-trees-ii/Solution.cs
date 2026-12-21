public class Solution
{
    public int[] MaxTargetNodes(int[][] edges1, int[][] edges2)
    {
        int[] c1 = Colors(edges1);
        int[] c2 = Colors(edges2);
        int ones1 = c1.Sum();
        int[] size1 = { c1.Length - ones1, ones1 };
        int ones2 = c2.Sum();
        int best2 = Math.Max(ones2, c2.Length - ones2);
        return c1.Select(c => size1[c] + best2).ToArray();
    }

    private static int[] Colors(int[][] edges)
    {
        int n = edges.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var color = new int[n];
        Array.Fill(color, -1);
        color[0] = 0;
        var stack = new Stack<int>();
        stack.Push(0);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            foreach (int v in adj[u])
            {
                if (color[v] >= 0) continue;
                color[v] = color[u] ^ 1;
                stack.Push(v);
            }
        }
        return color;
    }
}
