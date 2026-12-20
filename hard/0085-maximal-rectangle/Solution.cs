public class Solution
{
    public int MaximalRectangle(char[][] matrix)
    {
        if (matrix.Length == 0 || matrix[0].Length == 0) return 0;
        int cols = matrix[0].Length;
        var heights = new int[cols]; // run of consecutive '1's ending at the current row, per column
        int best = 0;
        foreach (var row in matrix)
        {
            for (int c = 0; c < cols; c++) heights[c] = row[c] == '1' ? heights[c] + 1 : 0;
            best = Math.Max(best, LargestInHistogram(heights));
        }
        return best;
    }

    private static int LargestInHistogram(int[] heights)
    {
        var stack = new Stack<int>(); // indices of bars with increasing heights
        int best = 0;
        int n = heights.Length;
        for (int i = 0; i <= n; i++)
        {
            int h = i < n ? heights[i] : 0;
            while (stack.Count > 0 && heights[stack.Peek()] >= h)
            {
                int height = heights[stack.Pop()];
                int left = stack.Count > 0 ? stack.Peek() : -1;
                best = Math.Max(best, height * (i - left - 1));
            }
            stack.Push(i);
        }
        return best;
    }
}
