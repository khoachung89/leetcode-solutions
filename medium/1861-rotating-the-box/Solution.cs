public class Solution
{
    public char[][] RotateTheBox(char[][] boxGrid)
    {
        int m = boxGrid.Length, n = boxGrid[0].Length;
        var result = new char[n][];
        for (int r = 0; r < n; r++)
        {
            result[r] = new char[m];
            Array.Fill(result[r], '.');
        }
        for (int i = 0; i < m; i++)
        {
            int col = m - 1 - i; // row i of the box becomes this column
            int land = n - 1;    // lowest free cell a falling stone can reach
            for (int j = n - 1; j >= 0; j--)
            {
                char cell = boxGrid[i][j];
                if (cell == '*')
                {
                    result[j][col] = '*';
                    land = j - 1; // stones to the left stop on this obstacle
                }
                else if (cell == '#')
                {
                    result[land][col] = '#';
                    land--;
                }
            }
        }
        return result;
    }
}
