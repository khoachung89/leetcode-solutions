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

    public int[] MinimumCost(int n, int[][] edges, int[][] query)
    {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        foreach (var e in edges) parent[Find(e[0])] = Find(e[1]);

        var compAnd = new int[n];
        Array.Fill(compAnd, -1); // -1 = all bits set
        foreach (var e in edges) compAnd[Find(e[0])] &= e[2];

        var ans = new int[query.Length];
        for (int i = 0; i < query.Length; i++)
        {
            int s = query[i][0], t = query[i][1];
            if (s == t) { ans[i] = 0; continue; }
            int rs = Find(s);
            ans[i] = rs == Find(t) ? compAnd[rs] : -1;
        }
        return ans;
    }
}
