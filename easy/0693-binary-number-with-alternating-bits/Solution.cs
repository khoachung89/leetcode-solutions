public class Solution
{
    public bool HasAlternatingBits(int n)
    {
        // Alternating bits: n XOR (n >> 1) is all ones, like 0b111.
        long x = n ^ (n >> 1);
        // A run of ones plus one is a single power of two, so it shares no bit with x.
        // long avoids overflow when x = 2^31 - 1.
        return (x & (x + 1)) == 0;
    }
}
