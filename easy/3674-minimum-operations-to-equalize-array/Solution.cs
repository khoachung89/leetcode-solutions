public class Solution
{
    public int MinOperations(int[] nums)
    {
        // one AND over the whole array makes every element equal
        return nums.All(x => x == nums[0]) ? 0 : 1;
    }
}
