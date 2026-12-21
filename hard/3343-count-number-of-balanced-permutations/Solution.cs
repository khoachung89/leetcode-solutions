public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long PowMod(long b, long e)
    {
        long r = 1;
        b %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    public int CountBalancedPermutations(string num)
    {
        int n = num.Length;
        var cnt = new int[10];
        foreach (char ch in num) cnt[ch - '0']++;
        int total = 0;
        for (int d = 0; d < 10; d++) total += d * cnt[d];
        if (total % 2 == 1) return 0;
        int half = total / 2;
        int even = (n + 1) / 2; // positions 0, 2, 4, ...
        int odd = n - even;

        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        var inv = new long[n + 1];
        inv[n] = PowMod(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;

        // dp[j, s]: j digits placed on even positions so far with sum s,
        // weighted by 1 / (a! * (c - a)!) for every digit already split
        var dp = new long[even + 1, half + 1];
        dp[0, 0] = 1;
        for (int d = 0; d < 10; d++)
        {
            int c = cnt[d];
            if (c == 0) continue;
            var nxt = new long[even + 1, half + 1];
            for (int j = 0; j <= even; j++)
                for (int s = 0; s <= half; s++)
                {
                    long v = dp[j, s];
                    if (v == 0) continue;
                    for (int a = 0; a <= c; a++)
                    {
                        // a copies of d on even positions, c - a on odd ones
                        int nj = j + a, ns = s + a * d;
                        if (nj > even || ns > half) break;
                        nxt[nj, ns] = (nxt[nj, ns] + v * inv[a] % MOD * inv[c - a]) % MOD;
                    }
                }
            dp = nxt;
        }
        return (int)(dp[even, half] * fact[even] % MOD * fact[odd] % MOD);
    }
}
