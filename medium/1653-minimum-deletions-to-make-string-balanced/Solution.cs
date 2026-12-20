public class Solution
{
    public int MinimumDeletions(string s)
    {
        int bSeen = 0; // 'b's seen so far in the prefix
        int best = 0;  // fewest deletions that make the prefix balanced
        foreach (char ch in s)
        {
            if (ch == 'b') bSeen++;
            else best = Math.Min(best + 1, bSeen); // delete this 'a', or every 'b' before it
        }
        return best;
    }
}
