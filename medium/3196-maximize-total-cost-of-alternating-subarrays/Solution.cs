public class Solution
{
    public long MaximumTotalCost(int[] nums)
    {
        // plus  = best total when the current element is taken with sign +
        // minus = best total when it is taken with sign - (it continues a subarray)
        long plus = nums[0], minus = long.MinValue / 2;
        for (int i = 1; i < nums.Length; i++)
        {
            long x = nums[i];
            long p = Math.Max(plus, minus) + x;
            minus = plus - x;
            plus = p;
        }
        return Math.Max(plus, minus);
    }
}
