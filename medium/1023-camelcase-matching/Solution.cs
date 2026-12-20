public class Solution
{
    public IList<bool> CamelMatch(string[] queries, string pattern)
    {
        var result = new List<bool>(queries.Length);
        foreach (var q in queries) result.Add(Matches(q, pattern));
        return result;
    }

    private static bool Matches(string q, string pattern)
    {
        int j = 0; // next pattern character to find
        foreach (char ch in q)
        {
            if (j < pattern.Length && ch == pattern[j]) j++;
            else if (char.IsUpper(ch)) return false; // an uppercase letter we were not allowed to insert
        }
        return j == pattern.Length;
    }
}
