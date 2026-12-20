public class Solution
{
    public int MinOperations(int[] nums, int x)
    {
        // Removing from both ends = keeping one middle block with sum total - x.
        long total = 0;
        foreach (int v in nums) total += v;
        long target = total - x;
        if (target < 0) return -1;
        int n = nums.Length;
        int best = -1; // longest window with sum == target
        long window = 0;
        int left = 0;
        for (int right = 0; right < n; right++)
        {
            window += nums[right];
            while (window > target) window -= nums[left++];
            if (window == target) best = Math.Max(best, right - left + 1);
        }
        return best == -1 ? -1 : n - best;
    }
}
