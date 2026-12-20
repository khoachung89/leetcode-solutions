public class Solution
{
    public int MinSteps(string s, string t)
    {
        var count = new int[26];
        for (int i = 0; i < s.Length; i++)
        {
            count[s[i] - 'a']++;
            count[t[i] - 'a']--;
        }
        // A positive count is a letter t is short of; each shortfall costs one replacement.
        int steps = 0;
        foreach (int c in count) if (c > 0) steps += c;
        return steps;
    }
}
