public class Solution
{
    public bool IsPalindromic(string s)
    {
        // Mirroring the bit string maps the byte of s[i] to the reversed byte of s[n-1-i].
        for (int i = 0, j = s.Length - 1; i <= j; i++, j--)
        {
            if (s[i] != Reverse8(s[j])) return false;
        }
        return true;
    }

    private static int Reverse8(int x)
    {
        int r = 0;
        for (int b = 0; b < 8; b++)
        {
            r = (r << 1) | (x & 1);
            x >>= 1;
        }
        return r;
    }
}
