public class Solution
{
    public int AppendCharacters(string s, string t)
    {
        // Greedily match the longest prefix of t that is a subsequence of s.
        int j = 0;
        for (int i = 0; i < s.Length && j < t.Length; i++)
        {
            if (s[i] == t[j]) j++;
        }
        return t.Length - j; // the unmatched tail must be appended
    }
}
