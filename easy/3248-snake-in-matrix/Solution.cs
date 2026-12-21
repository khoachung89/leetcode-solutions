public class Solution
{
    public int FinalPositionOfSnake(int n, IList<string> commands)
    {
        int row = 0, col = 0;
        foreach (var c in commands)
        {
            switch (c)
            {
                case "UP": row--; break;
                case "DOWN": row++; break;
                case "LEFT": col--; break;
                default: col++; break;
            }
        }
        return row * n + col;
    }
}
