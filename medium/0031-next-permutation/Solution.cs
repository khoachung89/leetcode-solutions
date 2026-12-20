public class Solution
{
    public void NextPermutation(int[] nums)
    {
        int n = nums.Length;
        // 1. find the rightmost i with nums[i] < nums[i + 1]
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) i--;
        if (i >= 0)
        {
            // 2. swap it with the rightmost value bigger than it
            int j = n - 1;
            while (nums[j] <= nums[i]) j--;
            (nums[i], nums[j]) = (nums[j], nums[i]);
        }
        // 3. the suffix is descending; reverse it to make it ascending
        Array.Reverse(nums, i + 1, n - i - 1);
    }
}
