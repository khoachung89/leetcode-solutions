public class Solution
{
    public long MinimumCost(string source, string target, char[] original, char[] changed, int[] cost)
    {
        const long INF = long.MaxValue / 4;
        var dist = new long[26, 26];
        for (int i = 0; i < 26; i++)
            for (int j = 0; j < 26; j++) dist[i, j] = i == j ? 0 : INF;
        for (int e = 0; e < cost.Length; e++)
        {
            int u = original[e] - 'a', v = changed[e] - 'a';
            dist[u, v] = Math.Min(dist[u, v], cost[e]);
        }
        for (int k = 0; k < 26; k++)
            for (int i = 0; i < 26; i++)
            {
                if (dist[i, k] == INF) continue;
                for (int j = 0; j < 26; j++)
                    if (dist[i, k] + dist[k, j] < dist[i, j]) dist[i, j] = dist[i, k] + dist[k, j];
            }
        long total = 0;
        for (int i = 0; i < source.Length; i++)
        {
            long d = dist[source[i] - 'a', target[i] - 'a'];
            if (d >= INF) return -1;
            total += d;
        }
        return total;
    }
}
