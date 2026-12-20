public class Solution
{
    public double MyPow(double x, int n)
    {
        long e = n; // widen first: -int.MinValue does not fit in an int
        if (e < 0)
        {
            x = 1 / x;
            e = -e;
        }
        double result = 1.0;
        while (e > 0)
        {
            if ((e & 1) == 1) result *= x; // this bit of n is set: include the current power of x
            x *= x;                        // x, x^2, x^4, x^8, ...
            e >>= 1;
        }
        return result;
    }
}
