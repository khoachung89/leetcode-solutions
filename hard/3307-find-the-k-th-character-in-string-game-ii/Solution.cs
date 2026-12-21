public class Solution
{
    public char KthCharacter(long k, int[] operations)
    {
        // Bit i of k - 1 says the character sits in the second half created by operation i.
        long x = k - 1;
        int i = 0, shifts = 0;
        while (x > 0)
        {
            if ((x & 1) == 1 && operations[i] == 1) shifts++;
            x >>= 1;
            i++;
        }
        return (char)('a' + shifts % 26);
    }
}
