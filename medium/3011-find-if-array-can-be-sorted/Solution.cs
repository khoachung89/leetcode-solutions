using System.Numerics;

public class Solution
{
    public bool CanSortArray(int[] nums)
    {
        int prevMax = 0; // largest value of the previous group
        int i = 0;
        while (i < nums.Length)
        {
            int bits = BitOperations.PopCount((uint)nums[i]);
            int lo = nums[i], hi = nums[i];
            while (i < nums.Length && BitOperations.PopCount((uint)nums[i]) == bits)
            {
                lo = Math.Min(lo, nums[i]);
                hi = Math.Max(hi, nums[i]);
                i++;
            }
            if (lo < prevMax) return false;
            prevMax = hi;
        }
        return true;
    }
}
