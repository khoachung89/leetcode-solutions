public class Solution
{
    private static readonly int[,] Small =
    {
        { 1, 0, 0, 0, 0 }, { 1, 1, 0, 0, 0 }, { 1, 2, 1, 0, 0 }, { 1, 3, 3, 1, 0 }, { 1, 4, 6, 4, 1 }
    };

    private static int BinomMod10(int m, int r)
    {
        // C(m, r) mod 2 by Lucas: odd exactly when r's bits are a subset of m's.
        int mod2 = (m & r) == r ? 1 : 0;
        // C(m, r) mod 5 by Lucas: product over base-5 digits.
        int mod5 = 1;
        while (r > 0 && mod5 != 0)
        {
            mod5 = mod5 * Small[m % 5, r % 5] % 5;
            m /= 5;
            r /= 5;
        }
        // Chinese remainder: 5 is 1 mod 2 and 0 mod 5, 6 is 0 mod 2 and 1 mod 5.
        return (5 * mod2 + 6 * mod5) % 10;
    }

    public bool HasSameDigits(string s)
    {
        int m = s.Length - 2;
        int first = 0, second = 0;
        for (int i = 0; i <= m; i++)
        {
            int c = BinomMod10(m, i);
            if (c == 0) continue;
            first = (first + c * (s[i] - '0')) % 10;
            second = (second + c * (s[i + 1] - '0')) % 10;
        }
        return first == second;
    }
}
