public class Solution
{
    public int FirstMissingPositive(int[] nums)
    {
        int n = nums.Length;
        // Put every value v in 1..n at index v - 1 (cyclic placement).
        for (int i = 0; i < n; i++)
        {
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i])
            {
                int j = nums[i] - 1;
                (nums[i], nums[j]) = (nums[j], nums[i]);
            }
        }
        // The first index whose value is wrong tells us the missing number.
        for (int i = 0; i < n; i++)
        {
            if (nums[i] != i + 1) return i + 1;
        }
        return n + 1;
    }
}
