public class Solution
{
    public bool CanMakeSquare(char[][] grid)
    {
        for (int i = 0; i < 2; i++)
        {
            for (int j = 0; j < 2; j++)
            {
                int black = 0;
                for (int r = i; r <= i + 1; r++)
                    for (int c = j; c <= j + 1; c++)
                        if (grid[r][c] == 'B') black++;
                if (black != 2) return true; // at most one change makes this 2 x 2 block uniform
            }
        }
        return false;
    }
}
