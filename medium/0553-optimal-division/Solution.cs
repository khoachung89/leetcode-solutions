public class Solution
{
    public string OptimalDivision(int[] nums)
    {
        if (nums.Length <= 2) return string.Join("/", nums);
        // Keep the first number as numerator and divide it by the smallest
        // possible denominator: nums[1] divided by every other number.
        return nums[0] + "/(" + string.Join("/", nums.Skip(1)) + ")";
    }
}
