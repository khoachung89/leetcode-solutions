public class Solution
{
    public int[] GetNoZeroIntegers(int n)
    {
        // Try a = 1, 2, ...; a valid split always shows up quickly.
        for (int a = 1; a < n; a++)
        {
            if (NoZero(a) && NoZero(n - a)) return new[] { a, n - a };
        }
        return new int[0];
    }

    private static bool NoZero(int x)
    {
        for (; x > 0; x /= 10)
        {
            if (x % 10 == 0) return false;
        }
        return true;
    }
}
