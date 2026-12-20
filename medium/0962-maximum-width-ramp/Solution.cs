public class Solution
{
    public int MaxWidthRamp(int[] nums)
    {
        // Only indexes that are new minimums (from the left) can be the best start.
        var stack = new Stack<int>(); // indexes with strictly decreasing values
        for (int i = 0; i < nums.Length; i++)
        {
            if (stack.Count == 0 || nums[i] < nums[stack.Peek()]) stack.Push(i);
        }
        int best = 0;
        // Scan ends from the right; each start popped has found its farthest end.
        for (int j = nums.Length - 1; j >= 0; j--)
        {
            while (stack.Count > 0 && nums[stack.Peek()] <= nums[j])
                best = Math.Max(best, j - stack.Pop());
        }
        return best;
    }
}
