public class Solution
{
    public int MinOperations(string s)
    {
        // the smallest letter other than 'a' has the longest way round to 'a';
        // on that way it sweeps up every larger letter, so its distance is the answer
        int best = 0;
        foreach (char ch in s)
        {
            int off = ch - 'a';
            if (off != 0) best = Math.Max(best, 26 - off);
        }
        return best;
    }
}
