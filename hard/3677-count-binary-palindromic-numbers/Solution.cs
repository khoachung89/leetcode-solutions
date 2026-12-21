public class Solution
{
    public int CountBinaryPalindromes(long n)
    {
        if (n == 0) return 1;
        int L = 64 - System.Numerics.BitOperations.LeadingZeroCount((ulong)n);
        long ans = 1; // the number 0
        // palindromes with fewer bits: the first half (leading bit 1) decides them
        for (int length = 1; length < L; length++) ans += 1L << ((length + 1) / 2 - 1);
        // palindromes with exactly L bits: count first halves below n's first half
        int half = (L + 1) / 2;
        long prefix = n >> (L - half);
        ans += prefix - (1L << (half - 1));
        // n's own first half: mirror it and compare
        long pal = prefix;
        long rest = prefix >> (L % 2); // the middle bit is not mirrored for odd L
        for (int i = 0; i < L / 2; i++)
        {
            pal = (pal << 1) | (rest & 1);
            rest >>= 1;
        }
        if (pal <= n) ans++;
        return (int)ans;
    }
}
