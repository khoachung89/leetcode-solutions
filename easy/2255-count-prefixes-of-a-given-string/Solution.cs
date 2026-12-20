public class Solution
{
    public int CountPrefixes(string[] words, string s)
    {
        int count = 0;
        foreach (var w in words)
            if (s.StartsWith(w, StringComparison.Ordinal)) count++;
        return count;
    }
}
