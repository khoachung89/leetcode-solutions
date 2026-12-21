public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    public long NumberOfSubsequences(int[] nums)
    {
        int n = nums.Length;
        var ratios = new Dictionary<int, long>(); // reduced nums[p] / nums[q] encoded as a * 1001 + b -> count
        long total = 0;
        for (int r = 4; r < n - 2; r++)
        {
            int q = r - 2; // the newest q that becomes legal for this r
            for (int p = 0; p < q - 1; p++)
            {
                int g = Gcd(nums[p], nums[q]);
                int key = nums[p] / g * 1001 + nums[q] / g;
                ratios[key] = ratios.GetValueOrDefault(key) + 1;
            }
            for (int s = r + 2; s < n; s++)
            {
                int g = Gcd(nums[s], nums[r]);
                total += ratios.GetValueOrDefault(nums[s] / g * 1001 + nums[r] / g);
            }
        }
        return total;
    }
}
