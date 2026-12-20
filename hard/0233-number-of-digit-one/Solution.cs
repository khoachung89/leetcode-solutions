public class Solution
{
    public int CountDigitOne(int n)
    {
        // Count, for each decimal position, how many numbers in 0..n have a 1 there.
        // long arithmetic: m * 10 passes int range when n is near 10^9.
        long total = 0;
        for (long m = 1; m <= n; m *= 10)
        {
            long high = n / (m * 10); // digits to the left of the position
            long cur = n / m % 10; // digit at the position
            long low = n % m; // digits to the right of the position
            total += high * m;
            if (cur > 1) total += m;
            else if (cur == 1) total += low + 1;
        }
        return (int)total;
    }
}
