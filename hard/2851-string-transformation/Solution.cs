public class Solution
{
    const long MOD = 1_000_000_007;

    static long Power(long b, long e)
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

    public int NumberOfWays(string s, string t, long k)
    {
        int n = s.Length;
        // Every operation is a rotation by a nonzero shift; find the shifts that turn s into t.
        // KMP failure function of t, then scan s + s[:-1].
        var fail = new int[n];
        for (int i = 1, j = 0; i < n; i++)
        {
            while (j > 0 && t[i] != t[j]) j = fail[j - 1];
            if (t[i] == t[j]) j++;
            fail[i] = j;
        }
        bool zeroOk = false; // shift 0 (s == t)
        long others = 0; // number of nonzero shifts that work
        for (int i = 0, j = 0; i < 2 * n - 1; i++)
        {
            char ch = s[i % n];
            while (j > 0 && ch != t[j]) j = fail[j - 1];
            if (ch == t[j]) j++;
            if (j == n)
            {
                if (i - n + 1 == 0) zeroOk = true;
                else others++;
                j = fail[j - 1];
            }
        }
        // ways to land on shift 0 / on one given nonzero shift after k moves
        long invN = Power(n, MOD - 2);
        long sign = k % 2 == 0 ? 1 : MOD - 1;
        long pw = Power(n - 1, k);
        long f0 = (pw + (n - 1) * sign % MOD) % MOD * invN % MOD;
        long f1 = (pw - sign + MOD) % MOD * invN % MOD;
        return (int)(((zeroOk ? f0 : 0) + others % MOD * f1) % MOD);
    }
}
