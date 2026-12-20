public class Solution
{
    public long MaxScore(int[] nums, int x)
    {
        long neg = long.MinValue / 4;
        // best[p] = best score of a path that currently ends on a value of parity p
        var best = new long[] { neg, neg };
        best[nums[0] & 1] = nums[0];
        for (int i = 1; i < nums.Length; i++)
        {
            int p = nums[i] & 1;
            long cand = Math.Max(best[p], best[p ^ 1] - x) + nums[i];
            if (cand > best[p]) best[p] = cand;
        }
        return Math.Max(best[0], best[1]);
    }
}
