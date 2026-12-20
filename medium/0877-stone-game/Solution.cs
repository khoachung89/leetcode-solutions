public class Solution
{
    public bool StoneGame(int[] piles)
    {
        // diff[i] (for the current length L) = best score lead the player to move can get
        // on piles[i .. i+L-1]. Taking an end gives that pile minus the opponent's best lead.
        int n = piles.Length;
        var diff = (int[])piles.Clone();
        for (int length = 2; length <= n; length++)
        {
            for (int i = 0; i + length <= n; i++)
            {
                int j = i + length - 1;
                diff[i] = Math.Max(piles[i] - diff[i + 1], piles[j] - diff[i]);
            }
        }
        return diff[0] > 0;
    }
}
