public class Solution
{
    public int ValueAfterKSeconds(int n, int k)
    {
        const int MOD = 1_000_000_007;
        var a = new int[n];
        Array.Fill(a, 1);
        for (int t = 0; t < k; t++)
        {
            // one second = one prefix-sum pass
            for (int i = 1; i < n; i++) a[i] = (a[i] + a[i - 1]) % MOD;
        }
        return a[n - 1];
    }
}
