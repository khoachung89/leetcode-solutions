public class Solution
{
    public int[] FindBall(int[][] grid)
    {
        int cols = grid[0].Length;
        var result = new int[cols];
        for (int start = 0; start < cols; start++)
        {
            int c = start;
            foreach (var row in grid)
            {
                int d = row[c]; // 1 sends the ball right, -1 sends it left
                int nc = c + d;
                // Stuck against a wall, or in a V formed with the neighbour board.
                if (nc < 0 || nc >= cols || row[nc] != d)
                {
                    c = -1;
                    break;
                }
                c = nc;
            }
            result[start] = c;
        }
        return result;
    }
}
