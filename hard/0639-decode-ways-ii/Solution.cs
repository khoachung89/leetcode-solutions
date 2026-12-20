public class Solution
{
    private const long MOD = 1_000_000_007;

    // ways to read c alone as a letter
    private static long One(char c) => c == '*' ? 9 : c == '0' ? 0 : 1;

    // ways to read the pair ab as one letter 10..26
    private static long Two(char a, char b)
    {
        if (a == '*' && b == '*') return 15; // 11-19 and 21-26
        if (a == '*') return b <= '6' ? 2 : 1; // 1b and maybe 2b
        if (b == '*') return a == '1' ? 9 : a == '2' ? 6 : 0;
        int v = (a - '0') * 10 + (b - '0');
        return v >= 10 && v <= 26 ? 1 : 0;
    }

    public int NumDecodings(string s)
    {
        long prev2 = 1, prev1 = One(s[0]); // f(i-2), f(i-1)
        for (int i = 1; i < s.Length; i++)
        {
            long cur = (One(s[i]) * prev1 + Two(s[i - 1], s[i]) * prev2) % MOD;
            prev2 = prev1;
            prev1 = cur;
        }
        return (int)prev1;
    }
}
