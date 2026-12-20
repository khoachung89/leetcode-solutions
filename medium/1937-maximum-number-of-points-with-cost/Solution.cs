public class Solution
{
    public long MaxPoints(int[][] points)
    {
        int n = points[0].Length;
        var prev = new long[n]; // best total ending at each column of the current row
        for (int c = 0; c < n; c++) prev[c] = points[0][c];
        var left = new long[n];
        var right = new long[n];
        for (int r = 1; r < points.Length; r++)
        {
            // left[c] = max over k <= c of prev[k] - (c - k); right[c] the same for k >= c.
            left[0] = prev[0];
            for (int c = 1; c < n; c++) left[c] = Math.Max(left[c - 1] - 1, prev[c]);
            right[n - 1] = prev[n - 1];
            for (int c = n - 2; c >= 0; c--) right[c] = Math.Max(right[c + 1] - 1, prev[c]);
            var cur = new long[n];
            for (int c = 0; c < n; c++) cur[c] = points[r][c] + Math.Max(left[c], right[c]);
            prev = cur;
        }
        return prev.Max();
    }
}
