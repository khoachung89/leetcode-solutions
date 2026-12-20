public class Solution
{
    public int[] ClosestDivisors(int num)
    {
        long a = num + 1L, b = num + 2L;
        long d = (long)Math.Sqrt(b);
        while (d * d > b) d--;
        while ((d + 1) * (d + 1) <= b) d++;
        // Walk divisors down from sqrt(num + 2): the first hit is the closest pair.
        // For the same d, num + 1 gives the smaller gap, so it is checked first.
        for (; d >= 1; d--)
        {
            if (a % d == 0) return new[] { (int)d, (int)(a / d) };
            if (b % d == 0) return new[] { (int)d, (int)(b / d) };
        }
        return Array.Empty<int>();
    }
}
