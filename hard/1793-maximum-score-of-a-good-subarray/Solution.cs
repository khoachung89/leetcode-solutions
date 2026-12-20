public class Solution
{
    public int MaximumScore(int[] nums, int k)
    {
        int n = nums.Length;
        int i = k, j = k;
        int low = nums[k];
        int best = low;
        while (i > 0 || j < n - 1)
        {
            // Grow toward the larger neighbour so the minimum drops as slowly as possible.
            int left = i > 0 ? nums[i - 1] : -1;
            int right = j < n - 1 ? nums[j + 1] : -1;
            if (left >= right)
            {
                i--;
                low = Math.Min(low, left);
            }
            else
            {
                j++;
                low = Math.Min(low, right);
            }
            best = Math.Max(best, low * (j - i + 1));
        }
        return best;
    }
}
