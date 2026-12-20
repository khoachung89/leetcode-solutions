public class Solution
{
    public double SoupServings(int n)
    {
        if (n >= 4800) return 1.0; // the answer is within 1e-5 of 1 from here on
        int m = (n + 24) / 25; // work in units of 25 ml
        int[][] ops = { new[] { 4, 0 }, new[] { 3, 1 }, new[] { 2, 2 }, new[] { 1, 3 } };
        // dp[a, b]: wanted probability with a units of A and b units of B left
        var dp = new double[m + 1, m + 1];
        for (int a = 0; a <= m; a++)
        {
            for (int b = 0; b <= m; b++)
            {
                if (a == 0 && b == 0) dp[a, b] = 0.5;
                else if (a == 0) dp[a, b] = 1.0;
                else if (b == 0) dp[a, b] = 0.0;
                else
                {
                    double sum = 0;
                    foreach (var op in ops) sum += dp[Math.Max(0, a - op[0]), Math.Max(0, b - op[1])];
                    dp[a, b] = 0.25 * sum;
                }
            }
        }
        return dp[m, m];
    }
}
