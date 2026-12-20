public class Solution
{
    public int PrimePalindrome(int n)
    {
        // Every even-length palindrome is divisible by 11, so apart from 11 itself only
        // odd-length palindromes can be prime.
        if (n >= 8 && n <= 11) return 11;
        // Mirroring the root 1, 2, 3, ... (without repeating its last digit) yields the
        // odd-length palindromes in increasing order.
        for (int root = 1; ; root++)
        {
            string s = root.ToString();
            var tail = s.Substring(0, s.Length - 1).ToCharArray();
            Array.Reverse(tail);
            long p = long.Parse(s + new string(tail));
            if (p >= n && IsPrime(p)) return (int)p;
        }
    }

    private static bool IsPrime(long x)
    {
        if (x < 2) return false;
        if (x % 2 == 0) return x == 2;
        for (long d = 3; d * d <= x; d += 2)
            if (x % d == 0) return false;
        return true;
    }
}
