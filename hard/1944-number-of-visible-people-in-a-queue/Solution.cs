public class Solution
{
    public int[] CanSeePersonsCount(int[] heights)
    {
        int n = heights.Length;
        var ans = new int[n];
        var stack = new Stack<int>(); // heights to the right, strictly decreasing from bottom to top
        for (int i = n - 1; i >= 0; i--)
        {
            int h = heights[i], seen = 0;
            while (stack.Count > 0 && stack.Peek() < h)
            {
                stack.Pop(); // shorter person: visible, and hidden for everyone further left
                seen++;
            }
            if (stack.Count > 0) seen++; // the first taller person is visible too
            ans[i] = seen;
            stack.Push(h);
        }
        return ans;
    }
}
