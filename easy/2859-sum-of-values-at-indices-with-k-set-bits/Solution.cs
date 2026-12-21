using System.Numerics;

public class Solution
{
    public int SumIndicesWithKSetBits(IList<int> nums, int k)
    {
        int total = 0;
        for (int i = 0; i < nums.Count; i++)
        {
            // popcount of the index, not the value
            if (BitOperations.PopCount((uint)i) == k) total += nums[i];
        }
        return total;
    }
}
