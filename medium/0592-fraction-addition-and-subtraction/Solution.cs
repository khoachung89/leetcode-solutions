public class Solution
{
    public string FractionAddition(string expression)
    {
        long num = 0, den = 1; // running sum num/den, kept in lowest terms
        int i = 0, n = expression.Length;
        while (i < n)
        {
            long sign = 1;
            if (expression[i] == '+' || expression[i] == '-')
            {
                sign = expression[i] == '-' ? -1 : 1;
                i++;
            }
            long a = 0;
            while (expression[i] != '/') a = a * 10 + (expression[i++] - '0');
            i++; // skip '/'
            long b = 0;
            while (i < n && char.IsDigit(expression[i])) b = b * 10 + (expression[i++] - '0');
            // num/den + sign*a/b, then reduce.
            num = num * b + sign * a * den;
            den *= b;
            long g = Gcd(Math.Abs(num), den);
            num /= g;
            den /= g;
        }
        return $"{num}/{den}";
    }

    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
