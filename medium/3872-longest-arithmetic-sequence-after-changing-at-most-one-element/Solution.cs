public class Solution
{
    public int LongestArithmetic(int[] nums)
    {
        int n = nums.Length;
        // left[i]: longest arithmetic run ending at i; right[i]: starting at i
        int[] left = new int[n], right = new int[n];
        left[0] = 1;
        right[n - 1] = 1;
        for (int i = 1; i < n; i++)
            left[i] = i >= 2 && nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2] ? left[i - 1] + 1 : 2;
        for (int i = n - 2; i >= 0; i--)
            right[i] = i + 2 < n && nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1] ? right[i + 1] + 1 : 2;

        int best = 0;
        for (int i = 0; i < n; i++)
        {
            // change the neighbour just after (or before) a run to extend it by one
            best = Math.Max(best, left[i] + (i + 1 < n ? 1 : 0));
            best = Math.Max(best, right[i] + (i > 0 ? 1 : 0));
        }
        for (int i = 1; i < n - 1; i++)
        {
            // change nums[i] itself so that it bridges the runs on both sides
            int gap = nums[i + 1] - nums[i - 1];
            if (gap % 2 != 0) continue;
            int d = gap / 2;
            int l = i >= 2 && nums[i - 1] - nums[i - 2] == d ? left[i - 1] : 1;
            int r = i + 2 < n && nums[i + 2] - nums[i + 1] == d ? right[i + 1] : 1;
            best = Math.Max(best, l + 1 + r);
        }
        return Math.Min(best, n);
    }
}
