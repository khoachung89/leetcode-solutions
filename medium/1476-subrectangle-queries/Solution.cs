public class SubrectangleQueries
{
    private readonly int[][] rect;
    private readonly List<int[]> updates = new(); // {row1, col1, row2, col2, value} in the order they happened

    public SubrectangleQueries(int[][] rectangle)
    {
        rect = rectangle;
    }

    public void UpdateSubrectangle(int row1, int col1, int row2, int col2, int newValue)
    {
        updates.Add(new[] { row1, col1, row2, col2, newValue });
    }

    public int GetValue(int row, int col)
    {
        // the newest update that covers the cell wins
        for (int i = updates.Count - 1; i >= 0; i--)
        {
            var u = updates[i];
            if (u[0] <= row && row <= u[2] && u[1] <= col && col <= u[3]) return u[4];
        }
        return rect[row][col];
    }
}
