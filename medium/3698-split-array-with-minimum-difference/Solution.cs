public class Solution
{
    public long SplitArray(int[] nums)
    {
        int n = nums.Length;
        // inc[i]: nums[0..i] strictly increasing; dec[i]: nums[i..n-1] strictly decreasing
        var inc = new bool[n];
        inc[0] = true;
        for (int i = 1; i < n; i++) inc[i] = inc[i - 1] && nums[i - 1] < nums[i];
        var dec = new bool[n];
        dec[n - 1] = true;
        for (int i = n - 2; i >= 0; i--) dec[i] = dec[i + 1] && nums[i] > nums[i + 1];

        long total = 0;
        foreach (int x in nums) total += x;
        long best = -1, prefix = 0;
        for (int i = 0; i < n - 1; i++)
        {
            prefix += nums[i];
            if (inc[i] && dec[i + 1])
            {
                long diff = Math.Abs(prefix - (total - prefix));
                if (best == -1 || diff < best) best = diff;
            }
        }
        return best;
    }
}
