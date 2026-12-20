public class Solution
{
    public int[][] RotateGrid(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        for (int layer = 0; layer < Math.Min(m, n) / 2; layer++)
        {
            int top = layer, left = layer, bottom = m - 1 - layer, right = n - 1 - layer;
            var cells = new List<(int r, int c)>();
            for (int r = top; r < bottom; r++) cells.Add((r, left));
            for (int c = left; c < right; c++) cells.Add((bottom, c));
            for (int r = bottom; r > top; r--) cells.Add((r, right));
            for (int c = right; c > left; c--) cells.Add((top, c));
            int size = cells.Count;
            var values = new int[size];
            for (int i = 0; i < size; i++) values[i] = grid[cells[i].r][cells[i].c];
            int shift = k % size;
            for (int i = 0; i < size; i++)
                grid[cells[i].r][cells[i].c] = values[(i - shift + size) % size];
        }
        return grid;
    }
}
