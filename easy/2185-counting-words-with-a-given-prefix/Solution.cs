public class Solution
{
    public int PrefixCount(string[] words, string pref)
    {
        int count = 0;
        foreach (var w in words)
            if (w.StartsWith(pref, StringComparison.Ordinal)) count++;
        return count;
    }
}
