public class Solution
{
    public bool IsOneBitCharacter(int[] bits)
    {
        int last = bits.Length - 1, i = 0;
        while (i < last) i += bits[i] + 1; // a 1 starts a 2-bit character, a 0 is a whole 1-bit one
        return i == last; // we landed on the final 0 instead of jumping over it
    }
}
