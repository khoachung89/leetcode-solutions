public class Solution
{
    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    public long FindKthSmallest(int[] coins, int k)
    {
        long hi = (long)coins.Min() * k; // the k-th multiple of the smallest coin
        int n = coins.Length;
        var lcmOf = new long[1 << n];
        lcmOf[0] = 1;
        var ls = new List<long>();
        var signs = new List<int>();
        for (int mask = 1; mask < (1 << n); mask++)
        {
            int low = mask & -mask;
            int i = System.Numerics.BitOperations.TrailingZeroCount(low);
            long prev = lcmOf[mask ^ low];
            lcmOf[mask] = prev > hi ? hi + 1 : prev / Gcd(prev, coins[i]) * coins[i];
            if (lcmOf[mask] <= hi)
            {
                ls.Add(lcmOf[mask]);
                signs.Add(System.Numerics.BitOperations.PopCount((uint)mask) % 2 == 1 ? 1 : -1);
            }
        }

        long Count(long x)
        {
            long c = 0;
            for (int t = 0; t < ls.Count; t++) c += signs[t] * (x / ls[t]);
            return c;
        }

        long lo = 1;
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (Count(mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
