public class Solution
{
    public bool IsRationalEqual(string s, string t)
    {
        return ToFraction(s) == ToFraction(t);
    }

    // Turn "I.N(R)" into a reduced fraction (numerator, denominator).
    // At most 4 + 4 + 4 digits, so everything fits in a long.
    private static (long, long) ToFraction(string s)
    {
        int dot = s.IndexOf('.');
        string integer = dot < 0 ? s : s.Substring(0, dot);
        string rest = dot < 0 ? "" : s.Substring(dot + 1);
        string nonRep = rest, rep = "";
        int open = rest.IndexOf('(');
        if (open >= 0)
        {
            nonRep = rest.Substring(0, open);
            rep = rest.Substring(open + 1, rest.Length - open - 2);
        }
        long powA = Pow10(nonRep.Length);
        long head = long.Parse(integer) * powA + (nonRep.Length > 0 ? long.Parse(nonRep) : 0);
        long num, den;
        // value = I + N / 10^a + R / (10^a * (10^b - 1))
        if (rep.Length == 0)
        {
            num = head;
            den = powA;
        }
        else
        {
            long nines = Pow10(rep.Length) - 1;
            den = powA * nines;
            num = head * nines + long.Parse(rep);
        }
        long g = Gcd(num, den);
        return (num / g, den / g);
    }

    private static long Pow10(int k)
    {
        long p = 1;
        for (int i = 0; i < k; i++) p *= 10;
        return p;
    }

    private static long Gcd(long a, long b) => b == 0 ? a : Gcd(b, a % b);
}
