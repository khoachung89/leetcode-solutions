public class Solution
{
    public int LenLongestFibSubseq(int[] arr)
    {
        int n = arr.Length;
        var index = new Dictionary<int, int>();
        for (int i = 0; i < n; i++) index[arr[i]] = i;
        // dp[j, k]: length of the longest Fibonacci-like run ending with arr[j], arr[k] (j < k).
        var dp = new int[n, n];
        int best = 0;
        for (int k = 0; k < n; k++)
        {
            for (int j = 0; j < k; j++)
            {
                dp[j, k] = 2;
                int prev = arr[k] - arr[j];
                if (prev < arr[j] && index.TryGetValue(prev, out int i))
                {
                    dp[j, k] = dp[i, j] + 1;
                    best = Math.Max(best, dp[j, k]);
                }
            }
        }
        return best; // stays 0 when no run of length >= 3 exists
    }
}
