public class Solution
{
    public int DiagonalPrime(int[][] nums)
    {
        int n = nums.Length;
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            foreach (int x in new[] { nums[i][i], nums[i][n - 1 - i] })
            {
                if (x > best && IsPrime(x)) best = x;
            }
        }
        return best;
    }

    private static bool IsPrime(int x)
    {
        if (x < 2) return false;
        for (int d = 2; (long)d * d <= x; d++) if (x % d == 0) return false;
        return true;
    }
}
