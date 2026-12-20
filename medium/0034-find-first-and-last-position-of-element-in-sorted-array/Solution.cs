public class Solution
{
    public int[] SearchRange(int[] nums, int target)
    {
        int first = LowerBound(nums, target);
        if (first == nums.Length || nums[first] != target) return new[] { -1, -1 };
        // last copy sits just before the first value >= target + 1 (long avoids overflow at int.MaxValue)
        return new[] { first, LowerBound(nums, (long)target + 1) - 1 };
    }

    // first index with nums[i] >= x
    private static int LowerBound(int[] nums, long x)
    {
        int lo = 0, hi = nums.Length;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
