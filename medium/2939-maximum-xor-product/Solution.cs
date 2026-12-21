public class Solution
{
    public int MaximumXorProduct(long a, long b, int n)
    {
        const long Mod = 1_000_000_007L;
        // Bits at position n and above cannot be changed by x.
        long ax = (a >> n) << n;
        long bx = (b >> n) << n;
        for (int i = n - 1; i >= 0; i--)
        {
            long abit = (a >> i) & 1, bbit = (b >> i) & 1;
            long bit = 1L << i;
            if (abit == bbit)
            {
                // x can make this bit 1 in both numbers.
                ax |= bit;
                bx |= bit;
            }
            else if (ax > bx)
            {
                // Exactly one of them gets the bit; give it to the smaller one.
                bx |= bit;
            }
            else
            {
                ax |= bit;
            }
        }
        return (int)((ax % Mod) * (bx % Mod) % Mod);
    }
}
