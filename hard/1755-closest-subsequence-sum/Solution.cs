public class Solution
{
    public int MinAbsDifference(int[] nums, int goal)
    {
        int half = nums.Length / 2;
        long[] left = SubsetSums(nums, 0, half);
        long[] right = SubsetSums(nums, half, nums.Length);
        Array.Sort(right);
        long best = Math.Abs((long)goal);
        foreach (long s in left)
        {
            long need = goal - s;
            int lo = 0, hi = right.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (right[mid] < need) lo = mid + 1;
                else hi = mid;
            }
            if (lo < right.Length) best = Math.Min(best, right[lo] - need);
            if (lo > 0) best = Math.Min(best, need - right[lo - 1]);
            if (best == 0) return 0;
        }
        return (int)best;
    }

    private static long[] SubsetSums(int[] nums, int from, int to)
    {
        var sums = new long[1 << (to - from)];
        int count = 1;
        for (int k = from; k < to; k++)
        {
            for (int i = 0; i < count; i++) sums[count + i] = sums[i] + nums[k];
            count *= 2;
        }
        return sums;
    }
}
