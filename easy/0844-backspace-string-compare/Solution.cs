public class Solution
{
    public bool BackspaceCompare(string s, string t)
    {
        int i = s.Length - 1, j = t.Length - 1;
        while (true)
        {
            i = NextKept(s, i);
            j = NextKept(t, j);
            if (i < 0 || j < 0) return i < 0 && j < 0;
            if (s[i] != t[j]) return false;
            i--;
            j--;
        }
    }

    // Index of the last character at or before i that survives the backspaces, or -1.
    private static int NextKept(string text, int i)
    {
        int skip = 0;
        while (i >= 0)
        {
            if (text[i] == '#') skip++;
            else if (skip > 0) skip--;
            else return i;
            i--;
        }
        return -1;
    }
}
