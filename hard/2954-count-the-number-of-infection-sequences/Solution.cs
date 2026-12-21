public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long Power(long b, long e)
    {
        long result = 1;
        b %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return result;
    }

    public int NumberOfSequence(int n, int[] sick)
    {
        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        long ans = fact[n - sick.Length];
        // Gaps at both ends: infection spreads from one side only.
        long denom = fact[sick[0]] * fact[n - 1 - sick[sick.Length - 1]] % MOD;
        // Inner gaps: each step picks the left or the right end, except the last.
        for (int i = 1; i < sick.Length; i++)
        {
            int g = sick[i] - sick[i - 1] - 1;
            if (g > 0)
            {
                denom = denom * fact[g] % MOD;
                ans = ans * Power(2, g - 1) % MOD;
            }
        }
        return (int)(ans * Power(denom, MOD - 2) % MOD);
    }
}
