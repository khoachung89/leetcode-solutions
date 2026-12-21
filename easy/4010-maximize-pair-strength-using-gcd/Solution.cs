public class Solution
{
    public long MaxPairStrength(int[] nums)
    {
        // a * b / gcd(a, b)^2 = (a / g) * (b / g): the product of the two coprime cofactors.
        long best = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            for (int j = i + 1; j < nums.Length; j++)
            {
                int g = Gcd(nums[i], nums[j]);
                best = Math.Max(best, (long)(nums[i] / g) * (nums[j] / g));
            }
        }
        return best;
    }

    private static int Gcd(int x, int y)
    {
        while (y != 0) (x, y) = (y, x % y);
        return x;
    }
}
