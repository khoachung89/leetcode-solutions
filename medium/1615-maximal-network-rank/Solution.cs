public class Solution
{
    public int MaximalNetworkRank(int n, int[][] roads)
    {
        var degree = new int[n];
        var connected = new bool[n, n];
        foreach (var r in roads)
        {
            degree[r[0]]++;
            degree[r[1]]++;
            connected[r[0], r[1]] = connected[r[1], r[0]] = true;
        }
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                // A road between i and j is counted in both degrees but is only one road.
                best = Math.Max(best, degree[i] + degree[j] - (connected[i, j] ? 1 : 0));
            }
        }
        return best;
    }
}
