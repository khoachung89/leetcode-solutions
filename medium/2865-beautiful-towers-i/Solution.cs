public class Solution
{
    public long MaximumSumOfHeights(IList<int> maxHeights)
    {
        int n = maxHeights.Count;
        long best = 0;
        for (int peak = 0; peak < n; peak++)
        {
            // Walk away from the peak; each tower is capped by its neighbour closer to the peak.
            long total = maxHeights[peak];
            int cap = maxHeights[peak];
            for (int i = peak - 1; i >= 0; i--)
            {
                cap = Math.Min(cap, maxHeights[i]);
                total += cap;
            }
            cap = maxHeights[peak];
            for (int i = peak + 1; i < n; i++)
            {
                cap = Math.Min(cap, maxHeights[i]);
                total += cap;
            }
            best = Math.Max(best, total);
        }
        return best;
    }
}
