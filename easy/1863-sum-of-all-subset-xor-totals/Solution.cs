public class Solution
{
    public int SubsetXORSum(int[] nums)
    {
        // A bit set in any number is set in exactly half of the 2^n subset XORs.
        int bits = 0;
        foreach (int x in nums) bits |= x;
        return bits << (nums.Length - 1);
    }
}
