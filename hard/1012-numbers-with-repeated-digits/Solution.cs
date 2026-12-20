public class Solution
{
    public int NumDupDigitsAtMostN(int n)
    {
        // count distinct-digit numbers < n + 1
        var digits = ((long)n + 1).ToString().Select(c => c - '0').ToArray();
        int length = digits.Length;
        long unique = 0;

        // shorter numbers: first digit 1-9, the rest distinct from 9 remaining digits
        for (int k = 1; k < length; k++) unique += 9 * Perm(9, k - 1);

        // same length, below n + 1: fix a prefix, put a smaller unused digit at i
        var seen = new bool[10];
        for (int i = 0; i < length; i++)
        {
            int d = digits[i];
            for (int x = i == 0 ? 1 : 0; x < d; x++)
            {
                if (!seen[x]) unique += Perm(9 - i, length - i - 1);
            }
            if (seen[d]) break;
            seen[d] = true;
        }

        return (int)(n - unique);
    }

    // ways to fill k positions with distinct digits picked from m choices
    private static long Perm(int m, int k)
    {
        long result = 1;
        for (int i = 0; i < k; i++) result *= m - i;
        return result;
    }
}
