public class Solution
{
    public bool IsGoodArray(int[] nums)
    {
        int g = 0;
        foreach (int x in nums)
        {
            g = Gcd(g, x);
            if (g == 1) return true; // gcd can only shrink, so 1 is final
        }
        return g == 1;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
