public class Solution
{
    public string[] FindWords(string[] words)
    {
        var rowOf = new Dictionary<char, int>();
        string[] rows = { "qwertyuiop", "asdfghjkl", "zxcvbnm" };
        for (int r = 0; r < rows.Length; r++)
        {
            foreach (char ch in rows[r]) rowOf[ch] = r;
        }
        return words
            .Where(w => w.ToLowerInvariant().Select(ch => rowOf[ch]).Distinct().Count() == 1)
            .ToArray();
    }
}
