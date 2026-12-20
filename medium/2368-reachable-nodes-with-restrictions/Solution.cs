public class Solution
{
    public int ReachableNodes(int n, int[][] edges, int[] restricted)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var blocked = new bool[n]; // restricted or already visited
        foreach (int r in restricted) blocked[r] = true;
        blocked[0] = true;
        var queue = new Queue<int>();
        queue.Enqueue(0);
        int count = 0;
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            count++;
            foreach (int v in adj[u])
            {
                if (!blocked[v])
                {
                    blocked[v] = true;
                    queue.Enqueue(v);
                }
            }
        }
        return count;
    }
}
