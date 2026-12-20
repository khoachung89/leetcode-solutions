using System.Numerics;

public class Solution
{
    public int MaxScore(int[] nums)
    {
        int m = nums.Length;
        static int Gcd(int a, int b)
        {
            while (b != 0) (a, b) = (b, a % b);
            return a;
        }
        var g = new int[m, m];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++)
                g[i, j] = Gcd(nums[i], nums[j]);
        // dp[mask]: best score once exactly the elements in `mask` have been used.
        var dp = new int[1 << m];
        Array.Fill(dp, -1);
        dp[0] = 0;
        var free = new List<int>();
        for (int mask = 0; mask < 1 << m; mask++)
        {
            if (dp[mask] < 0) continue;
            int op = BitOperations.PopCount((uint)mask) / 2 + 1; // number of the next operation
            free.Clear();
            for (int i = 0; i < m; i++) if ((mask >> i & 1) == 0) free.Add(i);
            // Any pair of unused elements may be the next operation.
            for (int a = 0; a < free.Count; a++)
            {
                for (int b = a + 1; b < free.Count; b++)
                {
                    int i = free[a], j = free[b];
                    int next = mask | 1 << i | 1 << j;
                    int cand = dp[mask] + op * g[i, j];
                    if (cand > dp[next]) dp[next] = cand;
                }
            }
        }
        return dp[(1 << m) - 1];
    }
}
