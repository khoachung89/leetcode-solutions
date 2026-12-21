public class Solution
{
    public int ResilientSubarray(int[] nums, int k)
    {
        int n = nums.Length;
        int best = 1;
        int i = 0;
        while (i < n)
        {
            int r = nums[i] % k;
            int j = i;
            while (j < n && nums[j] % k == r) j++;
            int m = j - i; // run of equal residues
            int step = k / Gcd(r, k); // (L - 1) must be a multiple of step
            best = Math.Max(best, 1 + (m - 1) / step * step);
            i = j;
        }
        return best;
    }

    private static int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
}
