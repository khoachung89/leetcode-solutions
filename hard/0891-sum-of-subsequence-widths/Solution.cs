public class Solution
{
    public int SumSubseqWidths(int[] nums)
    {
        const long MOD = 1_000_000_007;
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        var pow2 = new long[n];
        pow2[0] = 1;
        for (int i = 1; i < n; i++) pow2[i] = pow2[i - 1] * 2 % MOD;
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            // a[i] is the maximum of 2^i subsequences and the minimum of 2^(n-1-i).
            total = (total + a[i] * (pow2[i] - pow2[n - 1 - i])) % MOD;
        }
        return (int)((total % MOD + MOD) % MOD);
    }
}
