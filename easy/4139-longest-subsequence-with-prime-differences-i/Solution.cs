public class Solution
{
    public int LongestGoodSubsequence(int[] nums)
    {
        int n = nums.Length;
        var isPrime = new bool[n];
        for (int x = 2; x < n; x++)
        {
            isPrime[x] = true;
            for (int p = 2; p * p <= x; p++) if (x % p == 0) { isPrime[x] = false; break; }
        }
        // dp[j] = longest good subsequence that ends at index j (values do not matter)
        var dp = new int[n];
        int best = 0;
        for (int j = 0; j < n; j++)
        {
            dp[j] = 1;
            for (int i = 0; i < j; i++)
                if (isPrime[j - i] && dp[i] + 1 > dp[j]) dp[j] = dp[i] + 1;
            best = Math.Max(best, dp[j]);
        }
        return best;
    }
}
