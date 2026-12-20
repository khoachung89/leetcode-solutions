public class Solution
{
    public string CapitalizeTitle(string title)
    {
        var words = title.Split(' ');
        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i].ToLowerInvariant();
            words[i] = w.Length <= 2 ? w : char.ToUpperInvariant(w[0]) + w.Substring(1);
        }
        return string.Join(" ", words);
    }
}
