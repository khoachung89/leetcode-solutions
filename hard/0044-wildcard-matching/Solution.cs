public class Solution
{
    public bool IsMatch(string s, string p)
    {
        int i = 0, j = 0;
        int star = -1; // index of the last '*' seen in p
        int mark = 0;  // position in s where that '*' started matching
        while (i < s.Length)
        {
            if (j < p.Length && (p[j] == '?' || p[j] == s[i]))
            {
                i++;
                j++;
            }
            else if (j < p.Length && p[j] == '*')
            {
                star = j; // let '*' match nothing for now
                mark = i;
                j++;
            }
            else if (star != -1)
            {
                // Mismatch: let the last '*' swallow one more character and retry.
                mark++;
                i = mark;
                j = star + 1;
            }
            else
            {
                return false;
            }
        }
        // Only '*' may remain in the pattern.
        while (j < p.Length && p[j] == '*') j++;
        return j == p.Length;
    }
}
