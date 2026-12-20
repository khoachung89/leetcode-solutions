public class Solution
{
    public int MinimumLengthEncoding(string[] words)
    {
        // A word that is a suffix of another word can hide inside it for free.
        var keep = new HashSet<string>(words);
        foreach (var word in words)
            for (int k = 1; k < word.Length; k++) keep.Remove(word.Substring(k)); // proper suffixes
        // Each remaining word costs its length plus one '#'.
        int total = 0;
        foreach (var word in keep) total += word.Length + 1;
        return total;
    }
}
