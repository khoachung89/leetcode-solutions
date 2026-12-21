public class Solution
{
    public long Rob(int[] nums, int[] colors)
    {
        long take = nums[0], skip = 0; // best with house i robbed / not robbed
        for (int i = 1; i < nums.Length; i++)
        {
            long newTake = nums[i] + (colors[i] != colors[i - 1] ? Math.Max(take, skip) : skip);
            skip = Math.Max(take, skip);
            take = newTake;
        }
        return Math.Max(take, skip);
    }
}
