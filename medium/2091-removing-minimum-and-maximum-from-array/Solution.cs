public class Solution
{
    public int MinimumDeletions(int[] nums)
    {
        int n = nums.Length, a = 0, b = 0;
        for (int k = 1; k < n; k++)
        {
            if (nums[k] < nums[a]) a = k;
            if (nums[k] > nums[b]) b = k;
        }
        int i = Math.Min(a, b), j = Math.Max(a, b);
        // Both from the front, both from the back, or one from each side.
        return Math.Min(j + 1, Math.Min(n - i, i + 1 + (n - j)));
    }
}
