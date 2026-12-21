public class Solution
{
    public bool RepeatedStringMatch(string a, string b, int x, int y)
    {
        int la = a.Length, lb = b.Length;
        long length = (long)lb * y; // length of b repeated y times
        int g = Gcd(la, lb);
        // Pairs (i mod la, i mod lb) repeat every lcm(la, lb) characters.
        long check = Math.Min(length, (long)la / g * lb);
        for (int offset = 0; offset < la; offset++)
        {
            if (offset + length > (long)la * x) break; // would run past the end of a repeated x times
            bool ok = true;
            for (long i = 0; i < check && ok; i++)
            {
                if (b[(int)(i % lb)] != a[(int)((offset + i) % la)]) ok = false;
            }
            if (ok) return true;
        }
        return false;
    }

    private static int Gcd(int p, int q) => q == 0 ? p : Gcd(q, p % q);
}
