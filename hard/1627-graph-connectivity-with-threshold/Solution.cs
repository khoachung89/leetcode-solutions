public class Solution
{
    private int[] parent = Array.Empty<int>();

    public IList<bool> AreConnected(int n, int threshold, int[][] queries)
    {
        parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        // every pair sharing a divisor z > threshold is linked through z itself,
        // so it is enough to join each such z with all of its multiples
        for (int z = threshold + 1; z <= n; z++)
        {
            int rz = Find(z);
            for (int m = 2 * z; m <= n; m += z)
            {
                int rm = Find(m);
                if (rm != rz) parent[rm] = rz;
            }
        }
        var result = new List<bool>(queries.Length);
        foreach (var q in queries) result.Add(Find(q[0]) == Find(q[1]));
        return result;
    }

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }
}
