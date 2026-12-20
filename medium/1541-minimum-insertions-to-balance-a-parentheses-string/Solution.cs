public class Solution
{
    public int MinInsertions(string s)
    {
        int open = 0, inserted = 0, n = s.Length, i = 0; // open: '(' waiting for '))'
        while (i < n)
        {
            if (s[i] == '(')
            {
                open++;
                i++;
                continue;
            }
            // A ')' must come as '))': use the next char or insert one.
            if (i + 1 < n && s[i + 1] == ')') i += 2;
            else
            {
                inserted++;
                i++;
            }
            // The '))' closes a waiting '(' or needs an inserted one.
            if (open > 0) open--;
            else inserted++;
        }
        // Each leftover '(' still needs '))'.
        return inserted + 2 * open;
    }
}
