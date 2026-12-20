public class Solution
{
    public int MaximumTop(int[] nums, int k)
    {
        int n = nums.Length;
        if (n == 1 && k % 2 == 1) return -1; // the pile is empty after an odd number of moves
        int best = -1;
        // Remove k - 1 elements, then put back the largest of them.
        for (int i = 0; i < Math.Min(k - 1, n); i++) best = Math.Max(best, nums[i]);
        // Or remove exactly k elements so nums[k] becomes the top.
        if (k < n) best = Math.Max(best, nums[k]);
        return best;
    }
}
