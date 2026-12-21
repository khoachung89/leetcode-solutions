public class Solution
{
    private const long Mod = 1_000_000_007;

    private static long PowMod(long a, long e)
    {
        long r = 1;
        a %= Mod;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * a % Mod;
            a = a * a % Mod;
            e >>= 1;
        }
        return r;
    }

    public int NumberOfWays(int n, int x, int y)
    {
        // f[j]: ways to send the performers seen so far onto j chosen (ordered) stages,
        // every one of those j stages getting at least one performer.
        var f = new long[x + 1];
        f[0] = 1;
        for (int p = 0; p < n; p++)
        {
            for (int j = x; j >= 1; j--)
                // the new performer joins one of j used stages, or opens one of j "new" slots
                f[j] = (f[j] + f[j - 1]) * j % Mod;
            f[0] = 0;
        }
        long ans = 0, comb = 1, powy = 1; // comb = C(x, j), powy = y^j
        for (int j = 1; j <= x; j++)
        {
            comb = comb * (x - j + 1) % Mod * PowMod(j, Mod - 2) % Mod;
            powy = powy * y % Mod;
            ans = (ans + comb * f[j] % Mod * powy) % Mod;
        }
        return (int)ans;
    }
}
