public class Solution
{
    private int[] heights = Array.Empty<int>();
    private int height, width, best;

    public int TilingRectangle(int n, int m)
    {
        height = Math.Min(n, m); // fewer columns in the skyline
        width = Math.Max(n, m);
        heights = new int[width]; // filled height of each column
        best = n * m; // all 1 x 1 squares
        Dfs(0);
        return best;
    }

    private void Dfs(int count)
    {
        if (count >= best) return;
        int start = 0;
        for (int c = 1; c < width; c++) if (heights[c] < heights[start]) start = c; // leftmost lowest
        int low = heights[start];
        if (low == height) { best = count; return; }
        int end = start;
        while (end < width && heights[end] == low) end++;
        // biggest square that fits on this flat stretch and under the top
        int size = Math.Min(end - start, height - low);
        for (int s = size; s >= 1; s--) // big squares first find good answers early
        {
            for (int c = start; c < start + s; c++) heights[c] += s;
            Dfs(count + 1);
            for (int c = start; c < start + s; c++) heights[c] -= s;
        }
    }
}
