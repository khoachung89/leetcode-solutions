public class Solution
{
    private const long Mod = 1_000_000_007;
    // f11: no restriction, f10: last excluded, f01: first excluded, f00: both excluded
    private long[] f00 = Array.Empty<long>(), f01 = Array.Empty<long>(), f10 = Array.Empty<long>(), f11 = Array.Empty<long>();

    public int MaximumSumSubsequence(int[] nums, int[][] queries)
    {
        int size = 1;
        while (size < nums.Length) size *= 2;
        f00 = new long[2 * size];
        f01 = new long[2 * size];
        f10 = new long[2 * size];
        f11 = new long[2 * size];
        for (int i = 0; i < nums.Length; i++) f11[size + i] = Math.Max(nums[i], 0);
        for (int i = size - 1; i > 0; i--) Pull(i);

        long total = 0;
        foreach (var q in queries)
        {
            int i = size + q[0];
            f11[i] = Math.Max(q[1], 0);
            for (i >>= 1; i > 0; i >>= 1) Pull(i);
            total = (total + f11[1]) % Mod;
        }
        return (int)total;
    }

    private void Pull(int i)
    {
        int l = 2 * i, r = l + 1;
        long a = Math.Max(f00[l] + f10[r], f01[l] + f00[r]);
        long b = Math.Max(f00[l] + f11[r], f01[l] + f01[r]);
        long c = Math.Max(f10[l] + f10[r], f11[l] + f00[r]);
        long d = Math.Max(f10[l] + f11[r], f11[l] + f01[r]);
        f00[i] = a; f01[i] = b; f10[i] = c; f11[i] = d;
    }
}
