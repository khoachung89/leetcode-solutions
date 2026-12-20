public class Solution
{
    public int MinimumDifference(int[] nums)
    {
        int n = nums.Length / 2;
        long total = 0;
        foreach (int v in nums) total += v;

        List<long>[] left = SubsetSums(nums, 0, n);
        List<long>[] right = SubsetSums(nums, n, n);
        foreach (var lst in right) lst.Sort();

        long best = long.MaxValue;
        for (int k = 0; k <= n; k++)
        {
            List<long> candidates = right[n - k]; // the first array takes k from the left, n - k from the right
            foreach (long a in left[k])
            {
                // We want a + b as close as possible to total / 2, i.e. 2(a + b) close to total.
                long target = FloorDiv(total - 2 * a, 2);
                int j = LowerBound(candidates, target);
                for (int idx = j - 1; idx <= j; idx++)
                {
                    if (idx >= 0 && idx < candidates.Count)
                    {
                        long part = a + candidates[idx];
                        best = Math.Min(best, Math.Abs(total - 2 * part));
                    }
                }
                if (best == 0) return 0;
            }
        }
        return (int)best;
    }

    // byCount[k] = sums of all subsets of nums[start..start+n) with exactly k elements
    private static List<long>[] SubsetSums(int[] nums, int start, int n)
    {
        var byCount = new List<long>[n + 1];
        for (int k = 0; k <= n; k++) byCount[k] = new List<long>();
        for (int mask = 0; mask < 1 << n; mask++)
        {
            long s = 0;
            int bits = 0;
            for (int i = 0; i < n; i++)
            {
                if (((mask >> i) & 1) != 0)
                {
                    s += nums[start + i];
                    bits++;
                }
            }
            byCount[bits].Add(s);
        }
        return byCount;
    }

    private static long FloorDiv(long a, long b) => a >= 0 ? a / b : -((-a + b - 1) / b);

    private static int LowerBound(List<long> arr, long x)
    {
        int lo = 0, hi = arr.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (arr[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
