public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        int x = k;
        foreach (int v in nums) x ^= v;
        int bits = 0;
        while (x != 0)
        {
            x &= x - 1;
            bits++;
        }
        return bits;
    }
}
