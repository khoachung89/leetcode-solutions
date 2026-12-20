public class Solution
{
    public int MaxPower(string s)
    {
        int best = 1, run = 1;
        for (int i = 1; i < s.Length; i++)
        {
            // Extend the current run of equal letters, or start a new one.
            run = s[i] == s[i - 1] ? run + 1 : 1;
            if (run > best) best = run;
        }
        return best;
    }
}
