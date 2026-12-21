public class Solution
{
    public int FinalElement(int[] nums)
    {
        // Alice can keep either end at once; Bob can always hold her to the larger end.
        return Math.Max(nums[0], nums[nums.Length - 1]);
    }
}
