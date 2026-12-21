public class Solution
{
    public int[] LimitOccurrences(int[] nums, int k)
    {
        // in-place write pointer: keep nums[i] unless it would be the (k+1)-th copy
        int w = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            // sorted input: the k-th kept item back equals x exactly when x already has k copies
            if (w < k || nums[w - k] != x) nums[w++] = x;
        }
        return nums.Take(w).ToArray();
    }
}
