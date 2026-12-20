public class Solution
{
    public bool WinnerOfGame(string colors)
    {
        int alice = 0, bob = 0; // moves available to each player
        for (int i = 1; i + 1 < colors.Length; i++)
        {
            if (colors[i - 1] == colors[i] && colors[i] == colors[i + 1])
            {
                if (colors[i] == 'A') alice++;
                else bob++;
            }
        }
        return alice > bob;
    }
}
