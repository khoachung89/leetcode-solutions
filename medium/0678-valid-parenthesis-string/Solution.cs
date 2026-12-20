public class Solution
{
    public bool CheckValidString(string s)
    {
        // [lo, hi] = range of possible counts of unmatched '(' after the prefix read so far.
        int lo = 0, hi = 0;
        foreach (char ch in s)
        {
            if (ch == '(') { lo++; hi++; }
            else if (ch == ')') { lo--; hi--; }
            else { lo--; hi++; } // '*' may be ')', empty or '('
            if (hi < 0) return false; // even with every '*' as '(' there are too many ')'
            lo = Math.Max(lo, 0);     // a count below zero is never a valid choice
        }
        return lo == 0;
    }
}
