public class Solution
{
    public int MinimumIncompatibility(int[] nums, int k)
    {
        int n = nums.Length;
        int size = n / k;
        if (size == 1) return 0;
        // A value that appears more than k times cannot be spread over k groups.
        var freq = new Dictionary<int, int>();
        foreach (int v in nums)
        {
            freq[v] = freq.GetValueOrDefault(v) + 1;
            if (freq[v] > k) return -1;
        }
        int full = (1 << n) - 1;
        const int INF = int.MaxValue;

        // cost[mask] for every valid group: exactly `size` indexes, all values distinct.
        var cost = new int[full + 1];
        var byLow = new List<int>[n]; // valid groups by lowest index
        for (int i = 0; i < n; i++) byLow[i] = new List<int>();
        for (int mask = 1; mask <= full; mask++)
        {
            if (System.Numerics.BitOperations.PopCount((uint)mask) != size) continue;
            int seen = 0, lo = int.MaxValue, hi = int.MinValue, low = -1;
            bool ok = true;
            for (int i = 0; i < n && ok; i++)
            {
                if (((mask >> i) & 1) == 0) continue;
                if (low < 0) low = i;
                int v = nums[i];
                if (((seen >> v) & 1) != 0) ok = false; // values are 1..n
                seen |= 1 << v;
                lo = Math.Min(lo, v);
                hi = Math.Max(hi, v);
            }
            if (!ok) continue;
            cost[mask] = hi - lo;
            byLow[low].Add(mask);
        }

        // dp[mask]: least total incompatibility for filling the indexes in mask with
        // whole groups. The next group always takes the lowest free index.
        var dp = new int[full + 1];
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int mask = 0; mask < full; mask++)
        {
            if (dp[mask] == INF) continue;
            int free = full ^ mask;
            int low = System.Numerics.BitOperations.TrailingZeroCount(free);
            foreach (int g in byLow[low])
            {
                if ((g & mask) != 0) continue;
                int val = dp[mask] + cost[g];
                if (val < dp[mask | g]) dp[mask | g] = val;
            }
        }
        return dp[full] == INF ? -1 : dp[full];
    }
}
