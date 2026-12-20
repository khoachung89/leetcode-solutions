public class Solution
{
    public int NumSubarrayProductLessThanK(int[] nums, int k)
    {
        if (k <= 1) return 0; // every product is at least 1, so nothing is below k
        long prod = 1; // stays below k * 1000, but long keeps the multiply safe
        int left = 0, count = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            prod *= nums[right];
            while (prod >= k) prod /= nums[left++]; // shrink until the window's product fits again
            count += right - left + 1; // every subarray ending at right and starting in [left, right]
        }
        return count;
    }
}
