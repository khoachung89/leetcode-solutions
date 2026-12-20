public class Solution
{
    private const long Mod = 1_000_000_007;
    private static readonly int[] Primes = { 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 };

    // Bitmask of x's prime factors, or -1 if x has a squared prime factor.
    private static int PrimeMask(int x)
    {
        int m = 0;
        for (int b = 0; b < Primes.Length; b++)
        {
            int p = Primes[b];
            if (x % (p * p) == 0) return -1;
            if (x % p == 0) m |= 1 << b;
        }
        return m;
    }

    public int SquareFreeSubsets(int[] nums)
    {
        var count = new int[31];
        foreach (int x in nums) count[x]++;
        int size = 1 << Primes.Length;
        var dp = new long[size];
        dp[0] = 1; // empty choice among the values 2..30
        for (int x = 2; x <= 30; x++)
        {
            if (count[x] == 0) continue;
            int m = PrimeMask(x);
            if (m < 0) continue;
            // at most one copy of x can be taken; go downwards so each x is used once
            for (int s = size - 1; s >= 0; s--)
            {
                if ((s & m) == m && dp[s ^ m] != 0) dp[s] = (dp[s] + dp[s ^ m] * count[x]) % Mod;
            }
        }
        long total = 0;
        foreach (long v in dp) total = (total + v) % Mod;
        // every subset of the ones can be added freely
        for (int k = 0; k < count[1]; k++) total = total * 2 % Mod;
        return (int)((total - 1 + Mod) % Mod); // drop the empty subset
    }
}
