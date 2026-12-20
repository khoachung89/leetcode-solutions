public class Solution
{
    public bool BuddyStrings(string s, string goal)
    {
        if (s.Length != goal.Length) return false;
        if (s == goal)
        {
            // Swapping two equal letters keeps the string unchanged.
            return new HashSet<char>(s).Count < s.Length;
        }
        var diff = new List<int>();
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] != goal[i])
            {
                diff.Add(i);
                if (diff.Count > 2) return false;
            }
        }
        if (diff.Count != 2) return false;
        return s[diff[0]] == goal[diff[1]] && s[diff[1]] == goal[diff[0]];
    }
}
