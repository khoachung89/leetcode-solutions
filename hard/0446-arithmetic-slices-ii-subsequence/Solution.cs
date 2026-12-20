public class Solution
{
    public int NumberOfArithmeticSlices(int[] nums)
    {
        int n = nums.Length;
        // dp[i][d] = number of arithmetic subsequences of length >= 2 that end at i with difference d.
        // The difference needs a long: it can be as large as 2^32 - 1 in absolute value.
        var dp = new Dictionary<long, int>[n];
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            dp[i] = new Dictionary<long, int>();
            for (int j = 0; j < i; j++)
            {
                long d = (long)nums[i] - nums[j];
                dp[j].TryGetValue(d, out int c);
                total += c; // every sequence ending at j grows to length >= 3 by adding nums[i]
                dp[i].TryGetValue(d, out int cur);
                dp[i][d] = cur + c + 1; // those, plus the new pair (j, i)
            }
        }
        return (int)total;
    }
}
