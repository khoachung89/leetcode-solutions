public class Solution
{
    public int MatchPlayersAndTrainers(int[] players, int[] trainers)
    {
        Array.Sort(players);
        Array.Sort(trainers);
        int i = 0; // next unmatched player (weakest first)
        foreach (int t in trainers)
        {
            if (i < players.Length && players[i] <= t) i++;
        }
        return i;
    }
}
