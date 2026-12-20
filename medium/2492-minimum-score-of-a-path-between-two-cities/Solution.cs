public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int MinScore(int n, int[][] roads)
    {
        parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        foreach (var r in roads) parent[Find(r[0])] = Find(r[1]);
        int root = Find(1);
        int best = int.MaxValue;
        foreach (var r in roads)
        {
            if (Find(r[0]) == root && r[2] < best) best = r[2];
        }
        return best;
    }
}
