using System.Numerics;

public class Solution
{
    public long MaximizeXorAndXor(int[] nums)
    {
        int n = nums.Length;
        int size = 1 << n, full = size - 1;
        // AND and XOR of every subset, built from the subset without its lowest bit
        var andOf = new int[size];
        var xorOf = new int[size];
        for (int mask = 1; mask < size; mask++)
        {
            int low = mask & -mask, i = BitOperations.TrailingZeroCount(low), rest = mask ^ low;
            xorOf[mask] = xorOf[rest] ^ nums[i];
            andOf[mask] = rest == 0 ? nums[i] : andOf[rest] & nums[i];
        }
        long best = 0;
        var basis = new int[31]; // basis[b]: vector whose top bit is b (0 = empty)
        for (int b = 0; b < size; b++)
        {
            int r = full ^ b, t = xorOf[r], keep = ~t;
            Array.Clear(basis);
            // linear basis of the remaining numbers restricted to bits where t is 0
            for (int m = r; m != 0; )
            {
                int low = m & -m;
                m ^= low;
                int x = nums[BitOperations.TrailingZeroCount(low)] & keep;
                for (int bit = 30; bit >= 0 && x != 0; bit--)
                {
                    if (((x >> bit) & 1) == 0) continue;
                    if (basis[bit] == 0) { basis[bit] = x; x = 0; }
                    else x ^= basis[bit];
                }
            }
            int mx = 0;
            for (int bit = 30; bit >= 0; bit--)
                if (basis[bit] != 0 && (mx ^ basis[bit]) > mx) mx ^= basis[bit];
            // XOR(A) + XOR(C) = t + 2 * (bits of XOR(A) outside t)
            long cand = (long)andOf[b] + t + 2L * mx;
            if (cand > best) best = cand;
        }
        return best;
    }
}
