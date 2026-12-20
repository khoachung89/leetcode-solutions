public class Solution
{
    public int CountUnguarded(int m, int n, int[][] guards, int[][] walls)
    {
        // 0 = free and unseen, 1 = guard, 2 = wall, 3 = seen by a guard
        var grid = new byte[m * n];
        foreach (var g in guards) grid[g[0] * n + g[1]] = 1;
        foreach (var w in walls) grid[w[0] * n + w[1]] = 2;

        for (int r = 0; r < m; r++)
        {
            Sweep(grid, r * n, 1, n);
            Sweep(grid, r * n + n - 1, -1, n);
        }
        for (int c = 0; c < n; c++)
        {
            Sweep(grid, c, n, m);
            Sweep(grid, (m - 1) * n + c, -n, m);
        }
        int count = 0;
        foreach (byte v in grid) if (v == 0) count++;
        return count;
    }

    // Walk `count` cells starting at index `start`, moving by `step`.
    private static void Sweep(byte[] grid, int start, int step, int count)
    {
        bool seeing = false;
        for (int k = 0, idx = start; k < count; k++, idx += step)
        {
            byte v = grid[idx];
            if (v == 1) seeing = true;
            else if (v == 2) seeing = false;
            else if (seeing) grid[idx] = 3;
        }
    }
}
