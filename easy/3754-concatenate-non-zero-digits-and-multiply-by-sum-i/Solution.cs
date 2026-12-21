public class Solution
{
    public long SumAndMultiply(int n)
    {
        long x = 0, sum = 0;
        foreach (char c in n.ToString())
        {
            int d = c - '0';
            if (d != 0)
            {
                x = x * 10 + d;
                sum += d;
            }
        }
        return x * sum;
    }
}
