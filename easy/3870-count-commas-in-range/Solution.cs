public class Solution
{
    public int CountCommas(int n)
    {
        // every number >= 10^3 has a first comma, every number >= 10^6 a second one, ...
        int total = 0;
        for (long threshold = 1000; threshold <= n; threshold *= 1000)
        {
            total += (int)(n - threshold + 1);
        }
        return total;
    }
}
