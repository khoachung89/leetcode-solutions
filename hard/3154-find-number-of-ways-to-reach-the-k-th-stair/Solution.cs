public class Solution
{
    public int WaysToReachStair(int k)
    {
        // binomial coefficients C(n, r) for n up to 32
        var c = new long[33, 33];
        for (int n = 0; n <= 32; n++)
        {
            c[n, 0] = 1;
            for (int r = 1; r <= n; r++) c[n, r] = c[n - 1, r - 1] + c[n - 1, r];
        }
        long total = 0;
        for (int j = 0; j < 32; j++)
        {
            long d = (1L << j) - k;
            if (d >= 0 && d <= j + 1) total += c[j + 1, (int)d];
        }
        return (int)total;
    }
}
