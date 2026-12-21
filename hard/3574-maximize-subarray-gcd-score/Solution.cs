public class Solution
{
    public long MaxGCDScore(int[] nums, int k)
    {
        int n = nums.Length;
        // exponent of 2 in each number
        var twos = nums.Select(x => System.Numerics.BitOperations.TrailingZeroCount(x)).ToArray();
        long best = 0;
        for (int l = 0; l < n; l++)
        {
            long g = 0;
            int low = 64, cnt = 0;
            for (int r = l; r < n; r++)
            {
                g = Gcd(g, nums[r]);
                int t = twos[r];
                if (t < low) { low = t; cnt = 1; }
                else if (t == low) cnt++;
                // doubling every element with the smallest power of two doubles the gcd
                long score = (r - l + 1) * g * (cnt <= k ? 2 : 1);
                if (score > best) best = score;
            }
        }
        return best;
    }

    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
