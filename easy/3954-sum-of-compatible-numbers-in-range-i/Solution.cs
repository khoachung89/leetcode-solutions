public class Solution
{
    public int SumOfGoodIntegers(int n, int k)
    {
        int total = 0;
        for (int x = Math.Max(1, n - k); x <= n + k; x++)
        {
            if ((n & x) == 0) total += x;
        }
        return total;
    }
}
