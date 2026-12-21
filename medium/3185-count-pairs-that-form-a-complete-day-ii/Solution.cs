public class Solution
{
    public long CountCompleteDayPairs(int[] hours)
    {
        var seen = new long[24]; // seen[r] = earlier hours with remainder r
        long pairs = 0;
        foreach (int h in hours)
        {
            int r = h % 24;
            pairs += seen[(24 - r) % 24];
            seen[r]++;
        }
        return pairs;
    }
}
