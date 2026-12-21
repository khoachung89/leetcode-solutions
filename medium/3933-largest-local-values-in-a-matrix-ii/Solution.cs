public class Solution
{
    public int CountLocalMaximums(int[][] matrix)
    {
        int n = matrix.Length, m = matrix[0].Length;
        var byValue = new Dictionary<int, List<(int r, int c)>>();
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++)
            {
                int x = matrix[r][c];
                if (x == 0) continue;
                if (!byValue.TryGetValue(x, out var list)) byValue[x] = list = new List<(int, int)>();
                list.Add((r, c));
            }
        var pre = new int[n + 1, m + 1];
        int count = 0;
        foreach (var (x, cells) in byValue)
        {
            // pre[r, c]: number of cells greater than x in rows < r and cols < c
            for (int r = 0; r < n; r++)
            {
                int run = 0;
                for (int c = 0; c < m; c++)
                {
                    if (matrix[r][c] > x) run++;
                    pre[r + 1, c + 1] = pre[r, c + 1] + run;
                }
            }
            int Bigger(int r1, int r2, int c1, int c2)
            {
                r1 = Math.Max(r1, 0); c1 = Math.Max(c1, 0);
                r2 = Math.Min(r2, n - 1); c2 = Math.Min(c2, m - 1);
                if (r1 > r2 || c1 > c2) return 0;
                return pre[r2 + 1, c2 + 1] - pre[r1, c2 + 1] - pre[r2 + 1, c1] + pre[r1, c1];
            }
            foreach (var (r, c) in cells)
            {
                // the square of radius x without its corners = two overlapping rectangles
                if (Bigger(r - x, r + x, c - x + 1, c + x - 1) == 0 && Bigger(r - x + 1, r + x - 1, c - x, c + x) == 0) count++;
            }
        }
        return count;
    }
}
