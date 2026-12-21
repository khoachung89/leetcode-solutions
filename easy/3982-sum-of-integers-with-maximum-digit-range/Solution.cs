public class Solution
{
    public int MaxDigitRange(int[] nums)
    {
        int best = -1, total = 0;
        foreach (int x in nums)
        {
            int r = DigitRange(x);
            if (r > best)
            {
                best = r; // a new maximum restarts the sum
                total = x;
            }
            else if (r == best) total += x;
        }
        return total;
    }

    private static int DigitRange(int x)
    {
        int lo = 9, hi = 0;
        while (x > 0)
        {
            int d = x % 10;
            lo = Math.Min(lo, d);
            hi = Math.Max(hi, d);
            x /= 10;
        }
        return hi - lo;
    }
}
