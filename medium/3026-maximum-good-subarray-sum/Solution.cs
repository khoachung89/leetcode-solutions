public class Solution
{
    public long MaximumSubarraySum(int[] nums, int k)
    {
        // For each value, the smallest prefix sum just before an occurrence of it.
        var minBefore = new Dictionary<long, long>();
        long prefix = 0;
        long best = long.MinValue;
        foreach (int v in nums)
        {
            if (!minBefore.TryGetValue(v, out long seen) || prefix < seen) minBefore[v] = prefix;
            prefix += v; // sum of nums[0..j]
            foreach (long start in new[] { (long)v - k, (long)v + k }) // values allowed at the left end
            {
                if (minBefore.TryGetValue(start, out long low)) best = Math.Max(best, prefix - low);
            }
        }
        return best == long.MinValue ? 0 : best;
    }
}
