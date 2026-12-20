public class Solution
{
    public string NearestPalindromic(string n)
    {
        // n has at most 18 digits, and 10^18 + 1 still fits in a long.
        int length = n.Length;
        long num = long.Parse(n);
        long pow = 1;
        for (int i = 1; i < length; i++) pow *= 10; // 10^(length - 1)
        // Palindromes with one digit fewer (99...9) or one digit more (100...001).
        var candidates = new List<long> { pow - 1, pow * 10 + 1 };
        // Mirror the left half, after changing it by -1, 0 or +1.
        long half = long.Parse(n.Substring(0, (length + 1) / 2));
        foreach (long h in new[] { half - 1, half, half + 1 })
        {
            string left = h.ToString();
            string mirrored = length % 2 == 0 ? left : left.Substring(0, left.Length - 1);
            char[] right = mirrored.ToCharArray();
            Array.Reverse(right);
            string pal = left + new string(right);
            // Other lengths are covered above (and could overflow a long).
            if (pal.Length == length) candidates.Add(long.Parse(pal));
        }
        long best = -1;
        foreach (long p in candidates)
        {
            if (p == num) continue; // the answer may not be n itself
            long d = Math.Abs(p - num), bd = Math.Abs(best - num);
            // Closest first; on a tie the smaller one.
            if (best < 0 || d < bd || (d == bd && p < best)) best = p;
        }
        return best.ToString();
    }
}
