public class Solution
{
    public int MinimizeXor(int num1, int num2)
    {
        int need = System.Numerics.BitOperations.PopCount((uint)num2);
        int x = 0;
        // Copy num1's highest set bits first: each one cancels a 1 in the XOR.
        for (int bit = 30; bit >= 0 && need > 0; bit--)
        {
            if (((num1 >> bit) & 1) == 1) { x |= 1 << bit; need--; }
        }
        // Any bits still needed go to the lowest positions that are 0 in x.
        for (int bit = 0; need > 0; bit++)
        {
            if (((x >> bit) & 1) == 0) { x |= 1 << bit; need--; }
        }
        return x;
    }
}
