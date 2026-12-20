public class Solution
{
    public int ComponentValue(int[] nums, int[][] edges)
    {
        int n = nums.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // One traversal order from node 0 (children appear after parents).
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int> { 0 };
        seen[0] = true;
        for (int i = 0; i < order.Count; i++)
        {
            int u = order[i];
            foreach (int v in adj[u])
            {
                if (!seen[v])
                {
                    seen[v] = true;
                    parent[v] = u;
                    order.Add(v);
                }
            }
        }
        int total = 0;
        foreach (int x in nums) total += x;

        bool CanSplit(int target)
        {
            // Leftover sum of each subtree after cutting off finished components.
            var rest = (int[])nums.Clone();
            for (int i = n - 1; i >= 0; i--)
            {
                int u = order[i];
                if (rest[u] > target) return false;
                if (rest[u] == target) rest[u] = 0; // cut the edge above u
                if (parent[u] >= 0) rest[parent[u]] += rest[u];
            }
            return rest[0] == 0;
        }

        // Try the most components first; k components need total % k == 0.
        for (int k = n; k >= 1; k--)
        {
            if (total % k == 0 && CanSplit(total / k)) return k - 1;
        }
        return 0;
    }
}
