using System.Text;

public class Solution
{
    public string MostCommonWord(string paragraph, string[] banned)
    {
        var bannedSet = new HashSet<string>(banned);
        var counts = new Dictionary<string, int>();
        string best = "";
        int bestCount = 0;
        var word = new StringBuilder();
        // Every non-letter separates words; a sentinel space flushes the last word.
        foreach (char ch in paragraph + " ")
        {
            if (char.IsLetter(ch))
            {
                word.Append(char.ToLowerInvariant(ch));
                continue;
            }
            if (word.Length == 0) continue;
            string w = word.ToString();
            word.Clear();
            if (bannedSet.Contains(w)) continue;
            int c = counts.GetValueOrDefault(w) + 1;
            counts[w] = c;
            if (c > bestCount) { bestCount = c; best = w; }
        }
        return best;
    }
}
