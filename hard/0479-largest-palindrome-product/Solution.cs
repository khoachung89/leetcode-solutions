public class Solution
{
    public int LargestPalindrome(int n)
    {
        if (n == 1) return 9; // 3 * 3; for n >= 2 the best palindrome has 2n digits
        long b = 1;
        for (int i = 0; i < n; i++) b *= 10;
        for (long z = 1; z < b; z++)
        {
            // Candidate palindromes in decreasing order: left half = b - z.
            long left = b - z;
            long right = 0;
            for (long t = left; t > 0; t /= 10) right = right * 10 + t % 10;
            // Factors (b - x)(b - y): x + y = z + k and x * y = right + k * b, k >= 0.
            for (long k = 0; ; k++)
            {
                long s = z + k;
                long disc = s * s - 4 * (right + k * b);
                if (disc < 0) break; // disc only shrinks as k grows
                long r = (long)Math.Sqrt(disc);
                while (r * r > disc) r--;
                while ((r + 1) * (r + 1) <= disc) r++;
                if (r * r == disc)
                {
                    long x = (s - r) / 2;
                    long y = (s + r) / 2;
                    if (x >= 1 && b - y >= b / 10)
                        return (int)((left % 1337 * (b % 1337) + right) % 1337);
                }
            }
        }
        return -1;
    }
}
