public class Solution
{
    public int MinOperations(string s, int k)
    {
        int n = s.Length;
        long z = s.Count(ch => ch == '0');
        if (z == 0) return 0;
        // if any number of operations works, one at most n + 2 does
        for (long m = 1; m <= n + 2; m++)
        {
            long total = m * k; // flips spent
            if (total < z || (total - z) % 2 != 0) continue;
            // zeros need an odd count, ones an even count, each at most m
            long cap = m % 2 == 1 ? z * m + (n - z) * (m - 1) : z * (m - 1) + (n - z) * m;
            if (total <= cap) return (int)m;
        }
        return -1;
    }
}
