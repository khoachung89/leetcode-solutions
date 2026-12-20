public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public bool ContainsCycle(char[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        parent = new int[rows * cols];
        for (int i = 0; i < parent.Length; i++) parent[i] = i;
        int[][] steps = { new[] { 0, 1 }, new[] { 1, 0 } };
        for (int r = 0; r < rows; r++)
        {
            for (int c = 0; c < cols; c++)
            {
                // Only look right and down, so every edge is seen once.
                foreach (var d in steps)
                {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr < rows && nc < cols && grid[nr][nc] == grid[r][c])
                    {
                        int a = Find(r * cols + c), b = Find(nr * cols + nc);
                        if (a == b) return true; // this edge closes a loop
                        parent[a] = b;
                    }
                }
            }
        }
        return false;
    }
}
