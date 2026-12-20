public class Solution
{
    public int FindTheCity(int n, int[][] edges, int distanceThreshold)
    {
        const int Inf = int.MaxValue / 2; // a sum of two Inf values still fits in an int
        var dist = new int[n, n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                dist[i, j] = i == j ? 0 : Inf;
        foreach (var e in edges)
        {
            dist[e[0], e[1]] = Math.Min(dist[e[0], e[1]], e[2]);
            dist[e[1], e[0]] = Math.Min(dist[e[1], e[0]], e[2]);
        }
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
            {
                int dik = dist[i, k];
                if (dik == Inf) continue;
                for (int j = 0; j < n; j++)
                    if (dik + dist[k, j] < dist[i, j]) dist[i, j] = dik + dist[k, j];
            }
        int bestCity = -1, bestCount = n + 1;
        for (int i = 0; i < n; i++)
        {
            int count = 0;
            for (int j = 0; j < n; j++)
                if (j != i && dist[i, j] <= distanceThreshold) count++;
            if (count <= bestCount)
            {
                bestCity = i;
                bestCount = count;
            }
        }
        return bestCity;
    }
}
