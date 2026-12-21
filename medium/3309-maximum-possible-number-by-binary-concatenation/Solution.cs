public class Solution
{
    public int MaxGoodNumber(int[] nums)
    {
        int[][] orders = { new[] { 0, 1, 2 }, new[] { 0, 2, 1 }, new[] { 1, 0, 2 },
                           new[] { 1, 2, 0 }, new[] { 2, 0, 1 }, new[] { 2, 1, 0 } };
        int best = 0;
        foreach (var order in orders)
        {
            int value = 0;
            foreach (int i in order)
            {
                int x = nums[i];
                // shift left by the bit length of x, then append x's bits
                value = (value << (32 - System.Numerics.BitOperations.LeadingZeroCount((uint)x))) | x;
            }
            best = Math.Max(best, value);
        }
        return best;
    }
}
