public class Solution
{
    public int DivisibleGame(int[] nums)
    {
        const long MOD = 1_000_000_007;
        int n = nums.Length;
        // neg[i] = -(nums[0] + ... + nums[i-1]): the score if Bob took every element.
        var neg = new long[n + 1];
        for (int i = 0; i < n; i++) neg[i + 1] = neg[i] - nums[i];

        // For every k > 1 that divides some element, the indexes of its multiples (increasing).
        var positions = new Dictionary<int, List<int>>();
        void Add(int k, int i)
        {
            if (!positions.TryGetValue(k, out var list)) positions[k] = list = new List<int>();
            list.Add(i);
        }
        for (int i = 0; i < n; i++)
        {
            int v = nums[i];
            for (int d = 1; (long)d * d <= v; d++)
            {
                if (v % d != 0) continue;
                if (d > 1) Add(d, i);
                int e = v / d;
                if (e != d && e > 1) Add(e, i);
            }
        }

        // No k divides anything (all ones): Alice takes one element, k = 2.
        long best = -nums.Min();
        long bestK = 2;
        var keys = positions.Keys.ToList();
        keys.Sort();
        foreach (int k in keys)
        {
            // A best range starts and ends on a multiple of k (see solution.md).
            long taken = 0;
            long bestStart = long.MinValue / 4;
            long value = long.MinValue / 4;
            foreach (int p in positions[k])
            {
                bestStart = Math.Max(bestStart, -neg[p] - 2 * taken);
                taken += nums[p];
                value = Math.Max(value, neg[p + 1] + 2 * taken + bestStart);
            }
            if (value > best)
            {
                best = value;
                bestK = k;
            }
        }
        return (int)(((best * bestK) % MOD + MOD) % MOD);
    }
}
