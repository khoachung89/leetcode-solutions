using System.Numerics;

public class Solution
{
    private const long MOD = 1_000_000_007;

    public int CountEffective(int[] nums)
    {
        int n = nums.Length;
        int total = 0;
        foreach (int x in nums) total |= x;
        var bits = new List<int>();
        for (int b = 0; b < 31; b++) if (((total >> b) & 1) == 1) bits.Add(b);
        int m = bits.Count;
        // Compress every number to the m bits of total.
        var f = new int[1 << m];
        foreach (int x in nums)
        {
            int c = 0;
            for (int i = 0; i < m; i++) if (((x >> bits[i]) & 1) == 1) c |= 1 << i;
            f[c]++;
        }
        // Sum over subsets: f[mask] = how many numbers fit inside mask.
        for (int i = 0; i < m; i++)
            for (int mask = 0; mask < (1 << m); mask++)
                if (((mask >> i) & 1) == 1) f[mask] += f[mask ^ (1 << i)];
        var pow2 = new long[n + 1];
        pow2[0] = 1;
        for (int i = 0; i < n; i++) pow2[i + 1] = pow2[i] * 2 % MOD;
        int full = (1 << m) - 1;
        // Inclusion-exclusion: kept sets whose OR is exactly total.
        long keep = 0;
        for (int mask = 0; mask < (1 << m); mask++)
        {
            long term = pow2[f[mask]];
            keep = BitOperations.PopCount((uint)(full ^ mask)) % 2 == 1 ? keep - term : keep + term;
            keep %= MOD;
        }
        return (int)(((pow2[n] - keep) % MOD + MOD) % MOD);
    }
}
