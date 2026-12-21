public class Solution
{
    public int CountPartitions(int[] nums, int k)
    {
        const long Mod = 1_000_000_007;
        int n = nums.Length;
        // dp[i] = ways to split nums[0..i-1]; pre[i] = dp[0] + ... + dp[i-1]
        var dp = new long[n + 1];
        var pre = new long[n + 2];
        dp[0] = 1;
        pre[1] = 1;
        var maxq = new LinkedList<int>(); // indexes, values decreasing
        var minq = new LinkedList<int>(); // indexes, values increasing
        int left = 0;
        for (int i = 0; i < n; i++)
        {
            int x = nums[i];
            while (maxq.Count > 0 && nums[maxq.Last!.Value] <= x) maxq.RemoveLast();
            maxq.AddLast(i);
            while (minq.Count > 0 && nums[minq.Last!.Value] >= x) minq.RemoveLast();
            minq.AddLast(i);
            while ((long)nums[maxq.First!.Value] - nums[minq.First!.Value] > k)
            {
                left++;
                if (maxq.First.Value < left) maxq.RemoveFirst();
                if (minq.First!.Value < left) minq.RemoveFirst();
            }
            // the last segment is nums[j..i] for any j in [left, i]
            dp[i + 1] = ((pre[i + 1] - pre[left]) % Mod + Mod) % Mod;
            pre[i + 2] = (pre[i + 1] + dp[i + 1]) % Mod;
        }
        return (int)dp[n];
    }
}
