public class Solution
{
    public int ResiduePrefixes(string s)
    {
        var seen = new HashSet<char>();
        int count = 0;
        for (int i = 0; i < s.Length; i++)
        {
            seen.Add(s[i]);
            if (seen.Count == (i + 1) % 3) count++;
        }
        return count;
    }
}
