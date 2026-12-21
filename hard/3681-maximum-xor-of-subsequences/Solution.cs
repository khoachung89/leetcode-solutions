public class Solution
{
    public int MaxXorSubsequences(int[] nums)
    {
        // X ^ Y over two subsequences ranges over the XOR of every subset: build a linear basis
        var basis = new int[31]; // basis[b] has highest bit b, or is 0
        foreach (int v in nums)
        {
            int x = v;
            for (int b = 30; b >= 0; b--)
            {
                if (((x >> b) & 1) == 0) continue;
                if (basis[b] == 0)
                {
                    basis[b] = x;
                    break;
                }
                x ^= basis[b];
            }
        }
        int best = 0;
        for (int b = 30; b >= 0; b--) if ((best ^ basis[b]) > best) best ^= basis[b];
        return best;
    }
}
