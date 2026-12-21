public class Solution
{
    private static int Sign(int a, int b) => b > a ? 1 : b < a ? -1 : 0; // direction of a -> b

    public int LongestAlternating(int[] nums)
    {
        int n = nums.Length;
        var left = new int[n]; // longest alternating subarray ending at i
        left[0] = 1;
        for (int i = 1; i < n; i++)
        {
            int s = Sign(nums[i - 1], nums[i]);
            if (s == 0) left[i] = 1;
            else if (i >= 2 && Sign(nums[i - 2], nums[i - 1]) == -s) left[i] = left[i - 1] + 1;
            else left[i] = 2;
        }
        var right = new int[n]; // longest alternating subarray starting at i
        right[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--)
        {
            int s = Sign(nums[i], nums[i + 1]);
            if (s == 0) right[i] = 1;
            else if (i + 2 < n && Sign(nums[i + 1], nums[i + 2]) == -s) right[i] = right[i + 1] + 1;
            else right[i] = 2;
        }

        int best = left.Max();
        // remove nums[i] and glue the run ending at i - 1 to the run starting at i + 1
        for (int i = 1; i < n - 1; i++)
        {
            int s = Sign(nums[i - 1], nums[i + 1]);
            if (s == 0) continue;
            int a = i >= 2 && Sign(nums[i - 2], nums[i - 1]) == -s ? left[i - 1] : 1;
            int b = i + 2 < n && Sign(nums[i + 1], nums[i + 2]) == -s ? right[i + 1] : 1;
            best = Math.Max(best, a + b);
        }
        return best;
    }
}
