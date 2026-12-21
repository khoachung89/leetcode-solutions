public class Solution
{
    public int MaximumStrongPairXor(int[] nums)
    {
        int best = 0;
        int n = nums.Length;
        for (int i = 0; i < n; i++)
        {
            for (int j = i; j < n; j++)
            {
                int x = nums[i], y = nums[j];
                // Strong pair: the gap is at most the smaller value.
                if (Math.Abs(x - y) <= Math.Min(x, y)) best = Math.Max(best, x ^ y);
            }
        }
        return best;
    }
}
