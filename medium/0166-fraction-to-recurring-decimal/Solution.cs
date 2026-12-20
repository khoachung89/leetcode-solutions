using System.Text;

public class Solution
{
    public string FractionToDecimal(int numerator, int denominator)
    {
        if (numerator == 0) return "0";
        var sb = new StringBuilder();
        if ((numerator < 0) != (denominator < 0)) sb.Append('-');
        long n = Math.Abs((long)numerator), d = Math.Abs((long)denominator); // long: |int.MinValue| overflows int
        sb.Append(n / d);
        long r = n % d;
        if (r == 0) return sb.ToString();
        sb.Append('.');
        var seen = new Dictionary<long, int>(); // remainder -> index in sb of the digit it produces
        while (r != 0)
        {
            if (seen.TryGetValue(r, out int at))
            {
                sb.Insert(at, '(');
                sb.Append(')');
                break;
            }
            seen[r] = sb.Length;
            r *= 10;
            sb.Append(r / d);
            r %= d;
        }
        return sb.ToString();
    }
}
