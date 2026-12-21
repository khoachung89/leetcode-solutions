public class Solution
{
    public int NumberOfSubmatrices(char[][] grid)
    {
        int cols = grid[0].Length;
        // colBal[j] / colX[j]: (#X - #Y) and #X in column j over the rows seen so far
        var colBal = new int[cols];
        var colX = new int[cols];
        int count = 0;
        foreach (var row in grid)
        {
            int bal = 0, xs = 0; // running totals of the rectangle (0, 0) .. (current row, j)
            for (int j = 0; j < cols; j++)
            {
                char ch = row[j];
                if (ch == 'X')
                {
                    colBal[j]++;
                    colX[j]++;
                }
                else if (ch == 'Y')
                {
                    colBal[j]--;
                }
                bal += colBal[j];
                xs += colX[j];
                if (bal == 0 && xs > 0) count++;
            }
        }
        return count;
    }
}
