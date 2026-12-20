public class Solution
{
    // Directions: 0 left, 1 right, 2 up, 3 down. The opposite of d is d ^ 1.
    private static readonly int[] DR = { 0, 0, -1, 1 };
    private static readonly int[] DC = { -1, 1, 0, 0 };
    // OPEN[t] lists the sides a street of type t (1..6) connects.
    private static readonly int[][] OPEN =
    {
        new int[0], new[] { 0, 1 }, new[] { 2, 3 }, new[] { 0, 3 },
        new[] { 1, 3 }, new[] { 0, 2 }, new[] { 1, 2 },
    };

    public bool HasValidPath(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var seen = new bool[m, n];
        seen[0, 0] = true;
        var stack = new Stack<(int r, int c)>();
        stack.Push((0, 0));
        while (stack.Count > 0)
        {
            var (r, c) = stack.Pop();
            if (r == m - 1 && c == n - 1) return true;
            foreach (int d in OPEN[grid[r][c]])
            {
                int nr = r + DR[d], nc = c + DC[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr, nc]) continue;
                if (Array.IndexOf(OPEN[grid[nr][nc]], d ^ 1) < 0) continue; // no way back
                seen[nr, nc] = true;
                stack.Push((nr, nc));
            }
        }
        return false;
    }
}
