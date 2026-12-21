public class NeighborSum
{
    private static readonly int[][] Adjacent = { new[] { -1, 0 }, new[] { 1, 0 }, new[] { 0, -1 }, new[] { 0, 1 } };
    private static readonly int[][] Diagonal = { new[] { -1, -1 }, new[] { -1, 1 }, new[] { 1, -1 }, new[] { 1, 1 } };

    private readonly int[][] grid;
    private readonly int n;
    private readonly Dictionary<int, (int Row, int Col)> pos = new();

    public NeighborSum(int[][] grid)
    {
        this.grid = grid;
        n = grid.Length;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                pos[grid[i][j]] = (i, j);
    }

    private int SumAround(int value, int[][] deltas)
    {
        var (i, j) = pos[value];
        int total = 0;
        foreach (var d in deltas)
        {
            int r = i + d[0], c = j + d[1];
            if (r >= 0 && r < n && c >= 0 && c < n) total += grid[r][c];
        }
        return total;
    }

    public int AdjacentSum(int value) => SumAround(value, Adjacent);

    public int DiagonalSum(int value) => SumAround(value, Diagonal);
}
