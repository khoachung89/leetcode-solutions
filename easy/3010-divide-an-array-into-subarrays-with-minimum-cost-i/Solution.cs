public class Solution
{
    public int MinimumCost(int[] nums)
    {
        int first = int.MaxValue, second = int.MaxValue; // two smallest values after nums[0]
        for (int i = 1; i < nums.Length; i++)
        {
            int v = nums[i];
            if (v < first)
            {
                second = first;
                first = v;
            }
            else if (v < second) second = v;
        }
        return nums[0] + first + second;
    }
}
