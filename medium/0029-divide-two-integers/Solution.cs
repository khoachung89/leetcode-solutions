public class Solution
{
    public int Divide(int dividend, int divisor)
    {
        if (dividend == int.MinValue && divisor == -1) return int.MaxValue; // the only overflowing result
        bool negative = (dividend < 0) != (divisor < 0);
        // work with negative values: int.MinValue has no positive counterpart
        int a = dividend < 0 ? dividend : -dividend;
        int b = divisor < 0 ? divisor : -divisor;
        const int HalfMin = int.MinValue / 2;
        int q = 0; // quotient, kept negative as well
        while (a <= b)
        {
            int d = b, m = -1; // d = b * |m|
            while (d >= HalfMin && d + d >= a)
            {
                d += d;
                m += m;
            }
            a -= d;
            q += m;
        }
        return negative ? q : -q;
    }
}
