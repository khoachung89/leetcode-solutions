public class Solution
{
    public int MaxJumps(int[] arr, int d)
    {
        int n = arr.Length;
        var dp = new int[n]; // dp[i]: most indices visited starting from i
        Array.Fill(dp, 1);
        var idx = Enumerable.Range(0, n).OrderBy(k => arr[k]).ToArray();
        // Jumps only go to strictly lower bars, so lower bars are settled first.
        foreach (int i in idx)
        {
            foreach (int step in new[] { -1, 1 })
            {
                for (int j = i + step; j >= 0 && j < n && Math.Abs(j - i) <= d && arr[j] < arr[i]; j += step)
                    dp[i] = Math.Max(dp[i], dp[j] + 1);
            }
        }
        return dp.Max();
    }
}
