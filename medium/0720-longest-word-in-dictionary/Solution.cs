public class Solution
{
    public string LongestWord(string[] words)
    {
        // shorter words first, and alphabetical (ordinal) inside one length
        var sorted = words.OrderBy(w => w.Length).ThenBy(w => w, StringComparer.Ordinal);
        var built = new HashSet<string> { "" };
        string best = "";
        foreach (var word in sorted)
        {
            if (built.Contains(word.Substring(0, word.Length - 1)))
            {
                built.Add(word);
                if (word.Length > best.Length) best = word; // first buildable word of a new length is the smallest
            }
        }
        return best;
    }
}
