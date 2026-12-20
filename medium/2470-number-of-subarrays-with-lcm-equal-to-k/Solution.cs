public class Solution
{
    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    public int SubarrayLCM(int[] nums, int k)
    {
        int count = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            long lcm = 1;
            for (int j = i; j < nums.Length; j++)
            {
                lcm = lcm / Gcd(lcm, nums[j]) * nums[j];
                // The LCM only grows; once it no longer divides k it never will.
                if (k % lcm != 0) break;
                if (lcm == k) count++;
            }
        }
        return count;
    }
}
