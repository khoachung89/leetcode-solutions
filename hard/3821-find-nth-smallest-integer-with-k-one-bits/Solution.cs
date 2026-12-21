public class Solution
{
    public long NthSmallest(long n, int k)
    {
        // C[i, j] = binomial(i, j) for i <= 50
        var C = new long[51, 51];
        for (int i = 0; i <= 50; i++)
        {
            C[i, 0] = 1;
            for (int j = 1; j <= i; j++) C[i, j] = C[i - 1, j - 1] + C[i - 1, j];
        }
        long ans = 0;
        for (int p = 49; p >= 0 && k > 0; p--)
        {
            long below = C[p, k];
            if (n > below)
            {
                ans |= 1L << p;
                n -= below;
                k--;
            }
        }
        return ans;
    }
}
