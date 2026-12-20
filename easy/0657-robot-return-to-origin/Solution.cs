public class Solution
{
    public bool JudgeCircle(string moves)
    {
        // Back at the origin exactly when ups cancel downs and lefts cancel rights.
        int x = 0, y = 0;
        foreach (char m in moves)
        {
            if (m == 'U') y++;
            else if (m == 'D') y--;
            else if (m == 'R') x++;
            else x--;
        }
        return x == 0 && y == 0;
    }
}
