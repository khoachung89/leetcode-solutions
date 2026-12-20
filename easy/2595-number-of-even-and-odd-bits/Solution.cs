public class Solution
{
    public int[] EvenOddBit(int n)
    {
        var counts = new int[2];
        for (int i = 0; n > 0; i++, n >>= 1)
        {
            counts[i & 1] += n & 1;
        }
        return counts;
    }
}
