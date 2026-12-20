public class Solution
{
    public int FindClosestNumber(int[] nums)
    {
        int best = nums[0];
        foreach (int x in nums)
        {
            // Closer to zero wins; on a tie the larger value (the positive one) wins.
            if (Math.Abs(x) < Math.Abs(best) || (Math.Abs(x) == Math.Abs(best) && x > best)) best = x;
        }
        return best;
    }
}
