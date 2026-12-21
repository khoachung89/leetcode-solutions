public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    public int MaxLength(int[] nums)
    {
        // values are at most 10, so lcm <= 2520 and gcd <= 10: once the product
        // passes 25200 no longer subarray from this start can match
        const int Limit = 2520 * 10;
        int ans = 0, n = nums.Length;
        for (int i = 0; i < n; i++)
        {
            int prod = 1, g = 0, l = 1;
            for (int j = i; j < n; j++)
            {
                prod *= nums[j];
                if (prod > Limit) break;
                g = Gcd(g, nums[j]);
                l = l * nums[j] / Gcd(l, nums[j]);
                if (prod == l * g) ans = Math.Max(ans, j - i + 1);
            }
        }
        return ans;
    }
}
