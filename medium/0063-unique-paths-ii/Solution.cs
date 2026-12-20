public class Solution
{
    public int UniquePathsWithObstacles(int[][] obstacleGrid)
    {
        int cols = obstacleGrid[0].Length;
        // ways[j] = number of paths reaching column j of the current row.
        var ways = new int[cols];
        ways[0] = 1;
        foreach (var row in obstacleGrid)
        {
            for (int j = 0; j < cols; j++)
            {
                if (row[j] == 1) ways[j] = 0; // nothing can pass through a blocked cell
                else if (j > 0) ways[j] += ways[j - 1]; // from above (old value) + from the left
            }
        }
        return ways[cols - 1];
    }
}
