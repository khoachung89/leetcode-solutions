public class Solution
{
    public int MaximumXOR(int[] nums)
    {
        // an operation can only clear bits, so any bit set in some number can be kept
        // in exactly one number; the best XOR is the OR of everything
        int result = 0;
        foreach (int x in nums) result |= x;
        return result;
    }
}
