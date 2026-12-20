public class Solution
{
    public int NumberOfGoodSubarraySplits(int[] nums)
    {
        const long MOD = 1_000_000_007;
        long ans = 1;
        int prev = -1; // index of the previous 1
        for (int i = 0; i < nums.Length; i++)
        {
            if (nums[i] == 1)
            {
                if (prev >= 0) ans = ans * (i - prev) % MOD;
                prev = i;
            }
        }
        return prev >= 0 ? (int)ans : 0;
    }
}
