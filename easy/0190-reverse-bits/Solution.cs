public class Solution
{
    public uint ReverseBits(uint n)
    {
        uint result = 0;
        for (int i = 0; i < 32; i++)
        {
            result = (result << 1) | (n & 1); // move the lowest bit of n to the end of result
            n >>= 1;
        }
        return result;
    }
}
