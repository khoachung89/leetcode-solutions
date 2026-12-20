public class Solution
{
    public IList<IList<int>> ShiftGrid(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        int total = m * n;
        k %= total; // every total shifts bring the grid back
        var result = new int[m][];
        for (int i = 0; i < m; i++) result[i] = new int[n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                int dest = (i * n + j + k) % total; // position in the flattened grid
                result[dest / n][dest % n] = grid[i][j];
            }
        var answer = new List<IList<int>>();
        foreach (var row in result) answer.Add(row.ToList());
        return answer;
    }
}
