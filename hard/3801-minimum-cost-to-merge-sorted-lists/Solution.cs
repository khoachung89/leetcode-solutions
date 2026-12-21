public class Solution
{
    public long MinMergeCost(int[][] lists)
    {
        int n = lists.Length, full = (1 << n) - 1;
        var all = lists.SelectMany(l => l).ToArray();
        Array.Sort(all);
        var size = new int[full + 1];
        var median = new long[full + 1];
        for (int mask = 1; mask <= full; mask++)
        {
            int low = System.Numerics.BitOperations.TrailingZeroCount(mask);
            size[mask] = size[mask & (mask - 1)] + lists[low].Length;
            int need = (size[mask] - 1) / 2 + 1;
            int lo = 0, hi = all.Length - 1;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2, cnt = 0;
                for (int i = 0; i < n; i++)
                    if ((mask >> i & 1) == 1) cnt += UpperBound(lists[i], all[mid]);
                if (cnt >= need) hi = mid;
                else lo = mid + 1;
            }
            median[mask] = all[lo];
        }
        var dp = new long[full + 1];
        Array.Fill(dp, long.MaxValue);
        for (int i = 0; i < n; i++) dp[1 << i] = 0;
        for (int mask = 1; mask <= full; mask++)
        {
            if ((mask & (mask - 1)) == 0) continue;
            int lowBit = mask & -mask;
            long best = long.MaxValue;
            for (int sub = (mask - 1) & mask; sub > 0; sub = (sub - 1) & mask)
            {
                if ((sub & lowBit) == 0) continue;
                int rest = mask ^ sub;
                long cost = dp[sub] + dp[rest] + Math.Abs(median[sub] - median[rest]);
                if (cost < best) best = cost;
            }
            dp[mask] = best + size[mask];
        }
        return dp[full];
    }

    private static int UpperBound(int[] arr, int v)
    {
        int lo = 0, hi = arr.Length;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (arr[mid] <= v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
