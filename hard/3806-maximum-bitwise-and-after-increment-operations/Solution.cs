public class Solution
{
    public int MaximumAND(int[] nums, int k, int m)
    {
        int answer = 0;
        var costs = new long[nums.Length];
        for (int bit = 30; bit >= 0; bit--)
        {
            int want = answer | (1 << bit);
            for (int i = 0; i < nums.Length; i++)
            {
                int x = nums[i];
                int missing = want & ~x;
                if (missing == 0) { costs[i] = 0; continue; }
                int h = 31 - System.Numerics.BitOperations.LeadingZeroCount((uint)missing);
                long y = ((long)(x >> (h + 1)) << (h + 1)) | (1L << h) | (long)(want & ((1 << h) - 1));
                costs[i] = y - x;
            }
            Array.Sort(costs);
            long total = 0;
            for (int i = 0; i < m && total <= k; i++) total += costs[i];
            if (total <= k) answer = want;
        }
        return answer;
    }
}
