public class Solution
{
    public bool RotateString(string s, string goal)
    {
        // every rotation of s is a substring of s + s
        return s.Length == goal.Length && (s + s).Contains(goal, StringComparison.Ordinal);
    }
}
