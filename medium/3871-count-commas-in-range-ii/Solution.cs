public class Solution
{
    public long CountCommas(long n)
    {
        // every number >= 10^3 has a first comma, every number >= 10^6 a second one, ...
        long total = 0;
        for (long threshold = 1000; threshold <= n; threshold *= 1000)
        {
            total += (long)(n - threshold + 1);
        }
        return total;
    }
}
