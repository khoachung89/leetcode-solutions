public class Solution
{
    public int WaysToPartition(int[] nums, int k)
    {
        int n = nums.Length;
        long total = 0;
        foreach (int x in nums) total += x;
        // gaps[p - 1] = left sum - right sum for the pivot before index p (p = 1..n-1)
        var gaps = new long[n - 1];
        long run = 0;
        for (int p = 1; p < n; p++)
        {
            run += nums[p - 1];
            gaps[p - 1] = 2 * run - total;
        }

        var before = new Dictionary<long, int>(); // pivots p <= j: the changed index is on the right side
        var after = new Dictionary<long, int>();  // pivots p > j: the changed index is on the left side
        int best = 0;
        foreach (long g in gaps)
        {
            after[g] = after.GetValueOrDefault(g) + 1;
            if (g == 0) best++; // change nothing
        }
        for (int j = 0; j < n; j++)
        {
            long d = (long)k - nums[j];
            best = Math.Max(best, before.GetValueOrDefault(d) + after.GetValueOrDefault(-d));
            if (j + 1 < n)
            {
                // pivot j + 1 moves from "after" to "before"
                long g = gaps[j];
                after[g] -= 1;
                before[g] = before.GetValueOrDefault(g) + 1;
            }
        }
        return best;
    }
}
