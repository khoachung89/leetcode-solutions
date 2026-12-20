public class Solution
{
    public int FindNonMinOrMax(int[] nums)
    {
        if (nums.Length < 3) return -1;
        // Values are distinct: the median of any three is neither the global min nor max.
        int a = nums[0], b = nums[1], c = nums[2];
        return a + b + c - Math.Min(a, Math.Min(b, c)) - Math.Max(a, Math.Max(b, c));
    }
}
