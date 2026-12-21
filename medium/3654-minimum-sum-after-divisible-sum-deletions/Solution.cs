public class Solution
{
    public long MinArraySum(int[] nums, int k)
    {
        // best[r]: smallest dp value seen at a prefix whose sum is r modulo k
        var best = new Dictionary<int, long> { [0] = 0 };
        long dp = 0; // smallest sum that can remain of the current prefix
        int pre = 0;
        foreach (int x in nums)
        {
            pre = (int)((pre + (long)x) % k);
            dp += x; // keep x
            bool has = best.TryGetValue(pre, out long b);
            if (has && b < dp) dp = b; // delete the block since that prefix
            if (!has || dp < b) best[pre] = dp;
        }
        return dp;
    }
}
