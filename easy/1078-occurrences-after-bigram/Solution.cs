public class Solution
{
    public string[] FindOcurrences(string text, string first, string second)
    {
        var words = text.Split(' ');
        var result = new List<string>();
        // Slide a window of three words; keep the third when the first two match.
        for (int i = 0; i + 2 < words.Length; i++)
        {
            if (words[i] == first && words[i + 1] == second) result.Add(words[i + 2]);
        }
        return result.ToArray();
    }
}
