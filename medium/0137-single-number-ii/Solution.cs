public class Solution
{
    public int SingleNumber(int[] nums)
    {
        // For every bit, count how often it is set, modulo 3, with two bit masks:
        // a bit in `ones` means count % 3 == 1, a bit in `twos` means count % 3 == 2.
        int ones = 0, twos = 0;
        foreach (int x in nums)
        {
            ones = (ones ^ x) & ~twos;
            twos = (twos ^ x) & ~ones;
        }
        return ones;
    }
}
