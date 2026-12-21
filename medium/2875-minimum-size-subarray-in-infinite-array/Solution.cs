public class Solution
{
    public int MinSizeSubarray(int[] nums, int target)
    {
        int n = nums.Length;
        long total = 0;
        foreach (int x in nums) total += x;
        long full = target / total; // whole copies
        long rem = target % total;  // the rest
        if (rem == 0) return (int)(full * n);
        // shortest window with sum rem in nums + nums (positive values -> sliding window)
        int best = int.MaxValue;
        int left = 0;
        long s = 0;
        for (int right = 0; right < 2 * n; right++)
        {
            s += nums[right % n];
            while (s > rem)
            {
                s -= nums[left % n];
                left++;
            }
            if (s == rem) best = Math.Min(best, right - left + 1);
        }
        return best == int.MaxValue ? -1 : (int)(full * n + best);
    }
}
