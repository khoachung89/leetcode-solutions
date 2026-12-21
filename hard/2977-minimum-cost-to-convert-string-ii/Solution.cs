public class Solution
{
    public long MinimumCost(string source, string target, string[] original, string[] changed, int[] cost)
    {
        const long INF = long.MaxValue / 4;
        var children = new List<int[]> { NewNode() };
        var nodeId = new List<int> { -1 };
        int count = 0;

        int Insert(string word)
        {
            int node = 0;
            foreach (char ch in word)
            {
                int c = ch - 'a';
                if (children[node][c] < 0)
                {
                    children[node][c] = children.Count;
                    children.Add(NewNode());
                    nodeId.Add(-1);
                }
                node = children[node][c];
            }
            if (nodeId[node] < 0) nodeId[node] = count++;
            return nodeId[node];
        }

        int m = cost.Length;
        var us = new int[m];
        var vs = new int[m];
        for (int e = 0; e < m; e++)
        {
            us[e] = Insert(original[e]);
            vs[e] = Insert(changed[e]);
        }
        var dist = new long[count, count];
        for (int i = 0; i < count; i++)
            for (int j = 0; j < count; j++) dist[i, j] = i == j ? 0 : INF;
        for (int e = 0; e < m; e++) dist[us[e], vs[e]] = Math.Min(dist[us[e], vs[e]], cost[e]);
        for (int k = 0; k < count; k++)
            for (int i = 0; i < count; i++)
            {
                long dik = dist[i, k];
                if (dik == INF) continue;
                for (int j = 0; j < count; j++)
                    if (dik + dist[k, j] < dist[i, j]) dist[i, j] = dik + dist[k, j];
            }

        int n = source.Length;
        var dp = new long[n + 1];
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int i = 0; i < n; i++)
        {
            long b = dp[i];
            if (b == INF) continue;
            if (source[i] == target[i] && b < dp[i + 1]) dp[i + 1] = b;
            int p = 0, q = 0;
            for (int j = i; j < n; j++)
            {
                p = children[p][source[j] - 'a'];
                q = children[q][target[j] - 'a'];
                if (p < 0 || q < 0) break;
                int u = nodeId[p], v = nodeId[q];
                if (u >= 0 && v >= 0 && dist[u, v] < INF && b + dist[u, v] < dp[j + 1]) dp[j + 1] = b + dist[u, v];
            }
        }
        return dp[n] >= INF ? -1 : dp[n];
    }

    private static int[] NewNode()
    {
        var node = new int[26];
        Array.Fill(node, -1);
        return node;
    }
}
