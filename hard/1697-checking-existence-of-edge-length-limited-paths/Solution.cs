public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public bool[] DistanceLimitedPathsExist(int n, int[][] edgeList, int[][] queries)
    {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        var edges = edgeList.OrderBy(ed => ed[2]).ToArray();
        var order = Enumerable.Range(0, queries.Length).OrderBy(i => queries[i][2]).ToArray();
        var answer = new bool[queries.Length];
        int e = 0;
        foreach (int qi in order)
        {
            int p = queries[qi][0], q = queries[qi][1], limit = queries[qi][2];
            // Add every edge strictly shorter than this query's limit.
            while (e < edges.Length && edges[e][2] < limit)
            {
                int ru = Find(edges[e][0]), rv = Find(edges[e][1]);
                if (ru != rv) parent[ru] = rv;
                e++;
            }
            answer[qi] = Find(p) == Find(q);
        }
        return answer;
    }
}
