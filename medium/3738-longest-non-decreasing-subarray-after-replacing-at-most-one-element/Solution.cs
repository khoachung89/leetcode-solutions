public class Solution
{
    public int LongestSubarray(int[] nums)
    {
        int n = nums.Length;
        if (n <= 2) return n;
        // left[i]: longest non-decreasing run ending at i; right[i]: starting at i
        var left = new int[n];
        var right = new int[n];
        Array.Fill(left, 1);
        Array.Fill(right, 1);
        for (int i = 1; i < n; i++) if (nums[i - 1] <= nums[i]) left[i] = left[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--) if (nums[i] <= nums[i + 1]) right[i] = right[i + 1] + 1;
        int best = left.Max();
        for (int i = 0; i < n; i++)
        {
            // replace nums[i]: extend the run on its left or on its right by one cell
            if (i > 0) best = Math.Max(best, left[i - 1] + 1);
            if (i < n - 1) best = Math.Max(best, right[i + 1] + 1);
            // or bridge both runs when the neighbours already fit together
            if (i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1])
                best = Math.Max(best, left[i - 1] + 1 + right[i + 1]);
        }
        return best;
    }
}
