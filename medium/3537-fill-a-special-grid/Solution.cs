public class Solution
{
    private int[][] grid = Array.Empty<int[]>();

    public int[][] SpecialGrid(int N)
    {
        int size = 1 << N;
        grid = new int[size][];
        for (int i = 0; i < size; i++) grid[i] = new int[size];
        Fill(0, 0, size, 0);
        return grid;
    }

    private void Fill(int r, int c, int side, int start)
    {
        if (side == 1) { grid[r][c] = start; return; }
        int half = side / 2, block = half * half;
        Fill(r, c + half, half, start);                // top-right: smallest
        Fill(r + half, c + half, half, start + block); // bottom-right
        Fill(r + half, c, half, start + 2 * block);    // bottom-left
        Fill(r, c, half, start + 3 * block);           // top-left: largest
    }
}
