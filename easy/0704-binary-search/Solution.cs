public class Solution
{
    public int Search(int[] nums, int target)
    {
        int lo = 0, hi = nums.Length - 1; // the target, if present, is inside [lo, hi]
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) lo = mid + 1; // target is to the right of mid
            else hi = mid - 1; // target is to the left of mid
        }
        return -1;
    }
}
