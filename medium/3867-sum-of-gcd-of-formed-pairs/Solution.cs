public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    public long GcdSum(int[] nums)
    {
        var prefixGcd = new int[nums.Length];
        int mx = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            mx = Math.Max(mx, nums[i]);
            prefixGcd[i] = Gcd(nums[i], mx);
        }
        Array.Sort(prefixGcd);
        long total = 0;
        for (int i = 0, j = prefixGcd.Length - 1; i < j; i++, j--)
            total += Gcd(prefixGcd[i], prefixGcd[j]); // smallest with largest
        return total;
    }
}
