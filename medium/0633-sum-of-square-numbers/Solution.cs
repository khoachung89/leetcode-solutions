public class Solution
{
    public bool JudgeSquareSum(int c)
    {
        long a = 0, b = (long)Math.Sqrt(c); // a^2 + b^2 must reach c with a <= b
        while (b * b > c) b--;
        while ((b + 1) * (b + 1) <= c) b++;
        while (a <= b)
        {
            long s = a * a + b * b;
            if (s == c) return true;
            if (s < c) a++; // sum too small: grow the smaller square
            else b--;       // sum too large: shrink the larger square
        }
        return false;
    }
}
