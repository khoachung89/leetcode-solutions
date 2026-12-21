using System.Text;

public class Solution
{
    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    // Smallest sorted list of digits 2..9 whose product is r, or null if r has a prime factor above 7.
    private static List<int> MinDigits(long r)
    {
        var digits = new List<int>();
        for (int d = 9; d >= 2; d--)
        {
            while (r % d == 0)
            {
                digits.Add(d);
                r /= d;
            }
        }
        if (r != 1) return null;
        digits.Reverse();
        return digits;
    }

    private static string Build(string prefix, int length, List<int> digits)
    {
        var sb = new StringBuilder(prefix);
        sb.Append('1', length - digits.Count);
        foreach (int d in digits) sb.Append((char)('0' + d));
        return sb.ToString();
    }

    public string SmallestNumber(string num, long t)
    {
        var full = MinDigits(t);
        if (full == null) return "-1";
        int n = num.Length;
        // need[i]: what the digits from position i on must still supply, given the prefix num[0..i)
        var need = new long[n + 1];
        need[0] = t;
        int zero = n; // first position holding a 0; prefixes may not reach past it
        for (int i = 0; i < n; i++)
        {
            int d = num[i] - '0';
            if (d == 0)
            {
                zero = i;
                break;
            }
            need[i + 1] = need[i] / Gcd(need[i], d);
        }
        if (zero == n && need[n] == 1) return num;
        // keep the longest prefix of num we can, raise the next digit, fill the rest minimally
        for (int i = Math.Min(zero, n - 1); i >= 0; i--)
        {
            int rest = n - i - 1;
            for (int d = num[i] - '0' + 1; d <= 9; d++)
            {
                var digits = MinDigits(need[i] / Gcd(need[i], d));
                if (digits.Count <= rest)
                    return Build(num.Substring(0, i) + (char)('0' + d), rest, digits);
            }
        }
        // no answer with n digits: use the shortest longer one
        return Build("", Math.Max(n + 1, full.Count), full);
    }
}
