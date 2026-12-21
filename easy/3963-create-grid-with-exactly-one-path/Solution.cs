public class Solution
{
    public IList<string> CreateGrid(int m, int n)
    {
        // Open the first row and the last column; block everything else.
        // The only route is then: all the way right, then all the way down.
        var grid = new List<string>();
        for (int i = 0; i < m; i++)
        {
            grid.Add(i == 0 ? new string('.', n) : new string('#', n - 1) + ".");
        }
        return grid;
    }
}
