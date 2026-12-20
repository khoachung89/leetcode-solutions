public class Solution
{
    public int SearchInsert(int[] nums, int target)
    {
        // find the first index whose value is >= target (lower bound)
        int lo = 0, hi = nums.Length;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
