public class Solution
{
    public long MinCost(int[] nums)
    {
        int n = nums.Length;
        long total = (long)nums[0] + nums[n - 1]; // the two ends always pay
        long negSum = 0;
        int negCount = 0;
        long? maxNeg = null;    // negative value closest to zero
        long? minNonNeg = null; // smallest value >= 0
        for (int i = 1; i < n - 1; i++)
        {
            long x = nums[i];
            if (x < 0)
            {
                negSum += x;
                negCount++;
                if (maxNeg == null || x > maxNeg) maxNeg = x;
            }
            else if (minNonNeg == null || x < minNonNeg)
            {
                minNonNeg = x;
            }
        }
        // Interior endpoints must come in pairs: take every negative, then fix the parity.
        long extra = negSum;
        if (negCount % 2 == 1)
        {
            extra = negSum - maxNeg!.Value;
            if (minNonNeg != null) extra = Math.Min(extra, negSum + minNonNeg.Value);
        }
        return total + extra;
    }
}
