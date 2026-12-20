public class Solution
{
    public int[] SingleNumber(int[] nums)
    {
        int xorAll = 0;
        foreach (int x in nums) xorAll ^= x; // pairs cancel, leaving a ^ b
        int lowBit = unchecked(xorAll & -xorAll); // a bit where a and b differ
        int a = 0;
        foreach (int x in nums)
        {
            if ((x & lowBit) != 0) a ^= x; // only the group with that bit set
        }
        return new[] { a, xorAll ^ a };
    }
}
