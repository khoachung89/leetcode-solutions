public class Solution
{
    public long WeightedSum(int[] parent, int[] nums)
    {
        // BFS from the root gives every depth (a parent may have a larger label than its
        // child, so we cannot fill depths in index order). Then h = max depth and the
        // answer is sum(nums[i] * (h - depth[i] + 1)).
        int n = parent.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int i = 1; i < n; i++) children[parent[i]].Add(i);
        var depth = new int[n];
        depth[0] = 1;
        var order = new List<int> { 0 };
        for (int k = 0; k < order.Count; k++)
        {
            int u = order[k];
            foreach (int v in children[u])
            {
                depth[v] = depth[u] + 1;
                order.Add(v);
            }
        }
        int h = depth.Max();
        long sum = 0;
        for (int i = 0; i < n; i++) sum += (long)nums[i] * (h - depth[i] + 1);
        return sum;
    }
}
