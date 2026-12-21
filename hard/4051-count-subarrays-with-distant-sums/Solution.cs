public class Solution
{
    public long DistantSubarrays(int[] nums, int goal, int k)
    {
        int n = nums.Length;
        if (k == 0) return (long)n * (n + 1) / 2; // every subarray is at distance >= 0
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
        long[] vals = prefix.Distinct().OrderBy(v => v).ToArray();
        int m = vals.Length;
        var tree = new int[m + 1];

        int LowerBound(long x)
        {
            int lo = 0, hi = m;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (vals[mid] < x) lo = mid + 1; else hi = mid;
            }
            return lo;
        }
        int UpperBound(long x)
        {
            int lo = 0, hi = m;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (vals[mid] <= x) lo = mid + 1; else hi = mid;
            }
            return lo;
        }
        void Add(int i)
        {
            for (i++; i <= m; i += i & -i) tree[i]++;
        }
        int Below(int i) // how many inserted prefixes have rank < i
        {
            int s = 0;
            for (; i > 0; i -= i & -i) s += tree[i];
            return s;
        }

        long high = (long)goal + k, low = (long)goal - k;
        long ans = 0;
        int inserted = 0;
        foreach (long p in prefix)
        {
            ans += Below(UpperBound(p - high));            // earlier q <= p - high
            ans += inserted - Below(LowerBound(p - low));  // earlier q >= p - low
            Add(LowerBound(p));
            inserted++;
        }
        return ans;
    }
}
