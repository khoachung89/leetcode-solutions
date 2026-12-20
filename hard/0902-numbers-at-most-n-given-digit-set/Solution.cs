public class Solution
{
    public int AtMostNGivenDigitSet(string[] digits, int n)
    {
        string s = n.ToString();
        int L = s.Length, k = digits.Length;
        long total = 0;
        // every number with fewer digits than n
        for (int len = 1; len < L; len++) total += Pow(k, len);
        // numbers with exactly L digits, built from the left
        for (int i = 0; i < L; i++)
        {
            string c = s[i].ToString();
            int smaller = digits.Count(d => string.CompareOrdinal(d, c) < 0);
            total += smaller * Pow(k, L - i - 1); // any digit may follow a smaller one
            if (!digits.Contains(c)) return (int)total; // no tie continues
        }
        return (int)(total + 1); // n itself is made of allowed digits
    }

    private static long Pow(long b, int e)
    {
        long r = 1;
        while (e-- > 0) r *= b;
        return r;
    }
}
