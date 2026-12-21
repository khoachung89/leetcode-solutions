public class Solution
{
    public int SmallestNumber(int n, int t)
    {
        for (int x = n; ; x++)
        {
            int prod = 1;
            for (int y = x; y > 0; y /= 10) prod *= y % 10;
            if (prod % t == 0) return x;
        }
    }
}
