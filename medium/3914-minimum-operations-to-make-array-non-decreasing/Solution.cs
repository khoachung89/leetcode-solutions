public class Solution
{
    public long MinOperations(int[] nums)
    {
        // Each drop nums[i-1] > nums[i] must be paid for once; an operation on
        // nums[i..n-1] closes the drop at i and opens no new one.
        long total = 0;
        for (int i = 1; i < nums.Length; i++)
        {
            if (nums[i - 1] > nums[i]) total += nums[i - 1] - nums[i];
        }
        return total;
    }
}
