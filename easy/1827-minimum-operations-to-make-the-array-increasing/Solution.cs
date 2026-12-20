public class Solution
{
    public int MinOperations(int[] nums)
    {
        int ops = 0;
        int prev = nums[0];
        for (int i = 1; i < nums.Length; i++)
        {
            // Raise nums[i] just enough to exceed prev; raising more only costs more.
            int need = Math.Max(nums[i], prev + 1);
            ops += need - nums[i];
            prev = need;
        }
        return ops;
    }
}
