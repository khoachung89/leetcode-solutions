public class Solution
{
    public bool IsMiddleElementUnique(int[] nums)
    {
        int middle = nums[nums.Length / 2];
        int count = 0;
        foreach (int x in nums) if (x == middle) count++;
        return count == 1;
    }
}
