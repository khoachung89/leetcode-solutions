public class Solution
{
    public int LargestRectangleArea(int[] heights)
    {
        var stack = new Stack<int>(); // indices of bars with increasing heights
        int best = 0;
        int n = heights.Length;
        for (int i = 0; i <= n; i++)
        {
            int h = i < n ? heights[i] : 0; // a final bar of height 0 flushes the stack
            while (stack.Count > 0 && heights[stack.Peek()] >= h)
            {
                int height = heights[stack.Pop()];
                // the popped bar extends from just after the new stack top to i - 1
                int left = stack.Count > 0 ? stack.Peek() : -1;
                best = Math.Max(best, height * (i - left - 1)); // at most 10^4 * 10^5, fits in int
            }
            stack.Push(i);
        }
        return best;
    }
}
