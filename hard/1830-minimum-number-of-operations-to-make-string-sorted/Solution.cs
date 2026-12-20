public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long PowMod(long b, long e)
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

    public int MakeStringSorted(string s)
    {
        int n = s.Length;
        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        var invFact = new long[n + 1];
        invFact[n] = PowMod(fact[n], MOD - 2); // Fermat's little theorem
        for (int i = n; i > 0; i--) invFact[i - 1] = invFact[i] * i % MOD;

        var cnt = new int[26];
        long answer = 0;
        // The operation count equals the rank of s among its distinct permutations.
        for (int i = n - 1; i >= 0; i--)
        {
            int c = s[i] - 'a';
            cnt[c]++;
            long smaller = 0;
            for (int j = 0; j < c; j++) smaller += cnt[j];
            if (smaller == 0) continue;
            long ways = smaller * fact[n - i - 1] % MOD;
            foreach (int k in cnt) ways = ways * invFact[k] % MOD;
            answer = (answer + ways) % MOD;
        }
        return (int)answer;
    }
}
