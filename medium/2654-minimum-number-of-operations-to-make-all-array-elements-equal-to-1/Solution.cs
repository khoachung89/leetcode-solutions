public class Solution
{
    public int MinOperations(int[] nums)
    {
        int n = nums.Length;
        int ones = nums.Count(x => x == 1);
        if (ones > 0) return n - ones;
        int best = n + 1; // shortest window whose gcd is 1
        for (int i = 0; i < n; i++)
        {
            int g = nums[i];
            for (int j = i + 1; j < n; j++)
            {
                g = Gcd(g, nums[j]);
                if (g == 1)
                {
                    best = Math.Min(best, j - i + 1);
                    break;
                }
            }
        }
        if (best > n) return -1;
        return best - 1 + (n - 1);
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
