public class Solution
{
    public int LargestIsland(int[][] grid)
    {
        int n = grid.Length;
        var label = new int[n, n]; // island id per land cell (ids start at 1)
        var sizes = new List<int> { 0 }; // sizes[id] = number of cells of that island
        int[] dx = { 1, -1, 0, 0 }, dy = { 0, 0, 1, -1 };

        // 1) Label every island with an iterative flood fill and record its size.
        for (int r = 0; r < n; r++)
        {
            for (int c = 0; c < n; c++)
            {
                if (grid[r][c] != 1 || label[r, c] != 0) continue;
                int island = sizes.Count;
                label[r, c] = island;
                var stack = new Stack<(int, int)>();
                stack.Push((r, c));
                int size = 0;
                while (stack.Count > 0)
                {
                    var (x, y) = stack.Pop();
                    size++;
                    for (int d = 0; d < 4; d++)
                    {
                        int nx = x + dx[d], ny = y + dy[d];
                        if (nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] == 1 && label[nx, ny] == 0)
                        {
                            label[nx, ny] = island;
                            stack.Push((nx, ny));
                        }
                    }
                }
                sizes.Add(size);
            }
        }

        // 2) Try flipping each water cell: 1 + sizes of the distinct islands around it.
        int best = sizes.Max(); // no flip helps if there is no water (all land)
        var seen = new HashSet<int>();
        for (int r = 0; r < n; r++)
        {
            for (int c = 0; c < n; c++)
            {
                if (grid[r][c] != 0) continue;
                seen.Clear();
                for (int d = 0; d < 4; d++)
                {
                    int nx = r + dx[d], ny = c + dy[d];
                    if (nx >= 0 && nx < n && ny >= 0 && ny < n && label[nx, ny] != 0) seen.Add(label[nx, ny]);
                }
                int area = 1;
                foreach (int id in seen) area += sizes[id];
                best = Math.Max(best, area);
            }
        }
        return best;
    }
}
