public class Solution
{
    private static readonly int[][] Dirs = { new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 } };

    public int LongestIncreasingPath(int[][] matrix)
    {
        int m = matrix.Length, n = matrix[0].Length;
        // indeg[r, c] = number of strictly smaller neighbours (edges go small -> large).
        var indeg = new int[m, n];
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                foreach (var d in Dirs)
                {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] < matrix[r][c]) indeg[r, c]++;
                }
        var layer = new List<(int r, int c)>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (indeg[r, c] == 0) layer.Add((r, c));
        int length = 0;
        while (layer.Count > 0) // peel the DAG one layer at a time (Kahn's algorithm)
        {
            length++;
            var next = new List<(int r, int c)>();
            foreach (var (r, c) in layer)
                foreach (var d in Dirs)
                {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] > matrix[r][c])
                        if (--indeg[nr, nc] == 0) next.Add((nr, nc));
                }
            layer = next;
        }
        return length;
    }
}
