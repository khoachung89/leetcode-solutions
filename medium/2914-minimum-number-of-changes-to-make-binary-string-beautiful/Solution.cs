public class Solution
{
    public int MinChanges(string s)
    {
        // each aligned pair must become "00" or "11": one change fixes a mismatched pair
        int changes = 0;
        for (int i = 0; i < s.Length; i += 2)
            if (s[i] != s[i + 1]) changes++;
        return changes;
    }
}
