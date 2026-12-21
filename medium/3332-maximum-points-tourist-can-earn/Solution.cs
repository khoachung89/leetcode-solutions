public class Solution
{
    public int MaxScore(int n, int k, int[][] stayScore, int[][] travelScore)
    {
        // best[c] = most points with the days so far done and the tourist now in city c.
        var best = new int[n]; // any start city, nothing earned yet
        for (int day = 0; day < k; day++)
        {
            var next = new int[n];
            for (int c = 0; c < n; c++) next[c] = best[c] + stayScore[day][c];
            for (int src = 0; src < n; src++)
            {
                int b = best[src];
                var row = travelScore[src];
                for (int dst = 0; dst < n; dst++)
                {
                    int v = b + row[dst];
                    if (v > next[dst]) next[dst] = v;
                }
            }
            best = next;
        }
        return best.Max();
    }
}
