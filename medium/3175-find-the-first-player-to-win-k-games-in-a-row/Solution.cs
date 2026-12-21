public class Solution
{
    public int FindWinningPlayer(int[] skills, int k)
    {
        int cur = 0, wins = 0; // current champion and its streak
        for (int i = 1; i < skills.Length; i++)
        {
            if (skills[i] > skills[cur])
            {
                cur = i;
                wins = 1;
            }
            else
            {
                wins++;
            }
            if (wins == k) return cur;
        }
        return cur; // the strongest player: nobody can beat them afterwards
    }
}
