public class Solution
{
    public int SumBase(int n, int k)
    {
        int total = 0;
        while (n > 0)
        {
            total += n % k; // lowest base-k digit
            n /= k;
        }
        return total;
    }
}
