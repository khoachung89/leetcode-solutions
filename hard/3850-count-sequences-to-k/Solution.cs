public class Solution
{
    // exponents of 2, 3, 5 for the values 1..6
    private static readonly int[][] EXP =
    {
        new[] { 0, 0, 0 }, new[] { 0, 0, 0 }, new[] { 1, 0, 0 }, new[] { 0, 1, 0 },
        new[] { 2, 0, 0 }, new[] { 0, 0, 1 }, new[] { 1, 1, 0 },
    };

    public int CountSequences(int[] nums, long k)
    {
        int n = nums.Length;
        var target = new int[3];
        int[] primes = { 2, 3, 5 };
        for (int t = 0; t < 3; t++)
        {
            while (k % primes[t] == 0) { k /= primes[t]; target[t]++; }
        }
        if (k != 1) return 0; // k has another prime factor
        // exponent ranges: 2 in [-2n, 2n], 3 and 5 in [-n, n]
        int oa = 2 * n, ob = n, oc = n;
        int A = 4 * n + 1, B = 2 * n + 1, C = 2 * n + 1;
        if (target[0] > oa || target[1] > ob || target[2] > oc) return 0;
        int Idx(int a, int b, int c) => ((a + oa) * B + (b + ob)) * C + (c + oc);
        var dp = new long[A * B * C];
        dp[Idx(0, 0, 0)] = 1;
        foreach (int x in nums)
        {
            var e = EXP[x];
            int step = (e[0] * B + e[1]) * C + e[2]; // index shift for multiplying by x
            var nxt = new long[A * B * C];
            for (int i = 0; i < dp.Length; i++)
            {
                long w = dp[i];
                if (w == 0) continue;
                nxt[i] += w;
                nxt[i + step] += w;
                nxt[i - step] += w;
            }
            dp = nxt;
        }
        return (int)dp[Idx(target[0], target[1], target[2])];
    }
}
