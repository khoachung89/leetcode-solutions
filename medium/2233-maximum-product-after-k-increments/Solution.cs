public class Solution
{
    private const long Mod = 1_000_000_007;

    private static long PowMod(long b, long e)
    {
        long r = 1;
        b %= Mod;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % Mod;
            b = b * b % Mod;
            e >>= 1;
        }
        return r;
    }

    public int MaximumProduct(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        // Find the longest prefix a[0..m-1] that k increments can lift to a[m-1]:
        // those are the values the greedy "always bump the minimum" will touch.
        int m = 1;
        long prefix = a[0];
        while (m < n && (long)a[m] * (m + 1) - (prefix + a[m]) <= k)
        {
            prefix += a[m];
            m++;
        }
        // Spread prefix + k as evenly as possible over the first m values.
        long total = prefix + k;
        long baseVal = total / m, extra = total % m;
        long result = PowMod(baseVal, m - extra) * PowMod(baseVal + 1, extra) % Mod;
        for (int i = m; i < n; i++) result = result * a[i] % Mod;
        return (int)result;
    }
}
