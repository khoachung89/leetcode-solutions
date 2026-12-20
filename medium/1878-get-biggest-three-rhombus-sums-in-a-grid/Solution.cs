public class Solution
{
    public int[] GetBiggestThree(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var top = new List<int>(); // up to three distinct sums, largest first

        void Add(int v)
        {
            if (top.Contains(v)) return;
            top.Add(v);
            top.Sort((a, b) => b.CompareTo(a));
            if (top.Count > 3) top.RemoveAt(3);
        }

        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                Add(grid[r][c]); // a rhombus of size 0 is one cell
                // top corner (r, c); left/right corners on row r + k; bottom on row r + 2k
                for (int k = 1; r + 2 * k < m && c - k >= 0 && c + k < n; k++)
                {
                    int total = 0;
                    for (int t = 0; t < k; t++)
                    {
                        total += grid[r + t][c + t];             // top -> right
                        total += grid[r + k + t][c + k - t];     // right -> bottom
                        total += grid[r + 2 * k - t][c - t];     // bottom -> left
                        total += grid[r + k - t][c - k + t];     // left -> top
                    }
                    Add(total);
                }
            }
        }
        return top.ToArray();
    }
}
