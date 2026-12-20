public class Solution
{
    public int FindPoisonedDuration(int[] timeSeries, int duration)
    {
        if (timeSeries.Length == 0) return 0;
        int total = 0;
        for (int i = 0; i + 1 < timeSeries.Length; i++)
        {
            // an attack counts fully unless the next one cuts it short
            total += Math.Min(duration, timeSeries[i + 1] - timeSeries[i]);
        }
        return total + duration;
    }
}
