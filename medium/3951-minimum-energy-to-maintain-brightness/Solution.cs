public class Solution
{
    public long MinEnergy(int n, int brightness, int[][] intervals)
    {
        // b bulbs can light min(n, 3b) positions (place them at 1, 4, 7, ...),
        // so every active time unit needs ceil(brightness / 3) bulbs
        long bulbs = (brightness + 2) / 3;
        // count the active time units: length of the union of the intervals
        var sorted = intervals.OrderBy(x => x[0]).ToArray();
        long total = 0;
        long curS = sorted[0][0], curE = sorted[0][1];
        for (int i = 1; i < sorted.Length; i++)
        {
            long s = sorted[i][0], e = sorted[i][1];
            if (s > curE + 1)
            {
                total += curE - curS + 1;
                curS = s;
                curE = e;
            }
            else curE = Math.Max(curE, e);
        }
        total += curE - curS + 1;
        return bulbs * total;
    }
}
