public class Solution
{
    public int SingleNonDuplicate(int[] nums)
    {
        // Search over even indices only. Before the single element every pair
        // starts at an even index (nums[i] == nums[i + 1]); from it on, that breaks.
        int lo = 0, hi = nums.Length - 1;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (mid % 2 == 1) mid--;
            if (nums[mid] == nums[mid + 1]) lo = mid + 2; // pairs intact: go right
            else hi = mid; // pairing broken: answer at mid or to its left
        }
        return nums[lo];
    }
}
