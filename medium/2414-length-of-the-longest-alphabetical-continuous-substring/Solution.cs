public class Solution
{
    public int LongestContinuousSubstring(string s)
    {
        int best = 1, run = 1;
        for (int i = 1; i < s.Length; i++)
        {
            // extend the run when this letter is the one right after the previous letter
            run = s[i] == s[i - 1] + 1 ? run + 1 : 1;
            best = Math.Max(best, run);
        }
        return best;
    }
}
