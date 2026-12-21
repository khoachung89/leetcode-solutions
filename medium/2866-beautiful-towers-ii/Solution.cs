public class Solution
{
    public long MaximumSumOfHeights(IList<int> maxHeights)
    {
        var h = maxHeights;
        int n = h.Count;

        // left[i]: best sum on 0..i, non-decreasing, with tower i at h[i].
        var left = new long[n];
        var stack = new Stack<int>(); // indices with strictly increasing heights
        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && h[stack.Peek()] >= h[i]) stack.Pop();
            int j = stack.Count > 0 ? stack.Peek() : -1;
            left[i] = (j >= 0 ? left[j] : 0) + (long)h[i] * (i - j);
            stack.Push(i);
        }

        var right = new long[n];
        stack.Clear();
        for (int i = n - 1; i >= 0; i--)
        {
            while (stack.Count > 0 && h[stack.Peek()] >= h[i]) stack.Pop();
            int j = stack.Count > 0 ? stack.Peek() : n;
            right[i] = (j < n ? right[j] : 0) + (long)h[i] * (j - i);
            stack.Push(i);
        }

        long best = 0;
        for (int i = 0; i < n; i++) best = Math.Max(best, left[i] + right[i] - h[i]);
        return best;
    }
}
