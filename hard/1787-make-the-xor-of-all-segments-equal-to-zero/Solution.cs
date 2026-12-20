public class Solution
{
    public int MinChanges(int[] nums, int k)
    {
        const int LIMIT = 1 << 10; // every value is below 2^10, so every XOR is too
        const int INF = int.MaxValue / 2;
        var dp = new int[LIMIT];
        Array.Fill(dp, INF);
        dp[0] = 0; // dp[x]: fewest changes so far with XOR x
        for (int g = 0; g < k; g++)
        {
            var cnt = new Dictionary<int, int>();
            int size = 0;
            for (int i = g; i < nums.Length; i += k)
            {
                cnt[nums[i]] = cnt.GetValueOrDefault(nums[i]) + 1;
                size++;
            }
            int bestPrev = dp.Min();
            // Option 1: change the whole group to a value that reaches any x.
            var next = new int[LIMIT];
            Array.Fill(next, bestPrev + size);
            // Option 2: set the group to a value v that already appears in it.
            for (int x = 0; x < LIMIT; x++)
            {
                foreach (var (v, c) in cnt)
                {
                    int cand = dp[x ^ v] + size - c;
                    if (cand < next[x]) next[x] = cand;
                }
            }
            dp = next;
        }
        return dp[0];
    }
}
