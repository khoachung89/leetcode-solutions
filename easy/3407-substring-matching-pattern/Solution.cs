public class Solution
{
    public bool HasMatch(string s, string p)
    {
        int star = p.IndexOf('*');
        string left = p.Substring(0, star);
        string right = p.Substring(star + 1);
        int i = s.IndexOf(left, StringComparison.Ordinal); // earliest match of the left part leaves the most room
        if (i == -1) return false;
        return s.IndexOf(right, i + left.Length, StringComparison.Ordinal) != -1;
    }
}
