public class Solution
{
    public double GetProbability(int[] balls)
    {
        int k = balls.Length;
        int total = balls.Sum();
        int half = total / 2;
        int width = 2 * k + 1;
        // dp[c, d + k]: ways (balls distinguishable) to give box 1 exactly c balls so far,
        // with (distinct colours in box 1) - (distinct colours in box 2) == d.
        var dp = new long[half + 1, width];
        dp[0, k] = 1;
        foreach (int b in balls)
        {
            var next = new long[half + 1, width];
            for (int c = 0; c <= half; c++)
            {
                for (int d = 0; d < width; d++)
                {
                    long ways = dp[c, d];
                    if (ways == 0) continue;
                    for (int x = 0; x <= b && c + x <= half; x++)
                    {
                        int delta = (x > 0 ? 1 : 0) - (x < b ? 1 : 0);
                        next[c + x, d + delta] += ways * Binom(b, x);
                    }
                }
            }
            dp = next;
        }
        return (double)dp[half, k] / Binom(total, half);
    }

    private static long Binom(int n, int r)
    {
        long result = 1;
        for (int i = 1; i <= r; i++) result = result * (n - r + i) / i;
        return result;
    }
}
