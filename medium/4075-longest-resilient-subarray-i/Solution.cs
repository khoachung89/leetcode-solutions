public class Solution
{
    public int ResilientSubarray(int[] nums, int k)
    {
        // Resilient <=> all elements share one residue r and (length - 1) * r == 0 (mod k).
        int n = nums.Length, best = 1, i = 0;
        while (i < n)
        {
            int r = nums[i] % k, j = i;
            while (j < n && nums[j] % k == r) j++;
            int run = j - i;
            int step = k / Gcd(r, k); // length - 1 must be a multiple of step
            best = Math.Max(best, 1 + (run - 1) / step * step);
            i = j;
        }
        return best;
    }

    private static int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
}
