public class Solution
{
    public int CountSubmatrices(int[][] grid, int k)
    {
        int cols = grid[0].Length;
        var colsum = new long[cols]; // column sums of the rows seen so far
        int count = 0;
        foreach (var row in grid)
        {
            long prefix = 0;
            for (int j = 0; j < cols; j++)
            {
                colsum[j] += row[j];
                prefix += colsum[j]; // sum of the rectangle (0,0)..(i,j)
                // sums only grow to the right and downward, so later rows stop here too
                if (prefix > k) break;
                count++;
            }
        }
        return count;
    }
}
