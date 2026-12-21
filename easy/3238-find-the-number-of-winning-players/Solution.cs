public class Solution
{
    public int WinningPlayerCount(int n, int[][] pick)
    {
        var counts = new int[n, 11]; // counts[player, color]
        foreach (var p in pick) counts[p[0], p[1]]++;
        int winners = 0;
        for (int i = 0; i < n; i++)
        {
            int best = 0;
            for (int c = 0; c < 11; c++) best = Math.Max(best, counts[i, c]);
            if (best > i) winners++;
        }
        return winners;
    }
}
