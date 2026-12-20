public class Solution
{
    public int HammingDistance(int x, int y)
    {
        // Bits that differ are exactly the 1 bits of x XOR y; count them, clearing the lowest each time.
        int z = x ^ y;
        int count = 0;
        while (z != 0)
        {
            z &= z - 1;
            count++;
        }
        return count;
    }
}
