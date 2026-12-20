public class Solution
{
    public int CommonFactors(int a, int b)
    {
        int x = a, y = b;
        while (y != 0) { int t = x % y; x = y; y = t; }
        int g = x, count = 0;
        for (int i = 1; i * i <= g; i++)
        {
            if (g % i == 0) count += i * i == g ? 1 : 2;
        }
        return count;
    }
}
