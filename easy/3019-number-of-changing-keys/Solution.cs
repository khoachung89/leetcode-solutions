public class Solution
{
    public int CountKeyChanges(string s)
    {
        int changes = 0;
        // Case does not change the key, so compare lowercase neighbours.
        for (int i = 1; i < s.Length; i++)
            if (char.ToLowerInvariant(s[i]) != char.ToLowerInvariant(s[i - 1])) changes++;
        return changes;
    }
}
