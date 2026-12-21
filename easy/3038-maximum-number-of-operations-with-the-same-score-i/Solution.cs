public class Solution
{
    public int MaxOperations(int[] nums)
    {
        int score = nums[0] + nums[1], ops = 0;
        for (int i = 0; i + 1 < nums.Length && nums[i] + nums[i + 1] == score; i += 2) ops++;
        return ops;
    }
}
