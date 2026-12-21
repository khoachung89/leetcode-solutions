public class Solution
{
    public bool CheckDivisibility(int n)
    {
        int s = 0, p = 1, x = n;
        while (x > 0)
        {
            int d = x % 10;
            s += d;
            p *= d;
            x /= 10;
        }
        return n % (s + p) == 0;
    }
}
