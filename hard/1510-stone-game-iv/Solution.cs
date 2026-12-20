public class Solution
{
    public bool WinnerSquareGame(int n)
    {
        // win[k]: the player to move with k stones left wins.
        var win = new bool[n + 1];
        for (int k = 1; k <= n; k++)
        {
            for (int j = 1; j * j <= k; j++)
            {
                if (!win[k - j * j]) // leave the opponent a losing pile
                {
                    win[k] = true;
                    break;
                }
            }
        }
        return win[n];
    }
}
