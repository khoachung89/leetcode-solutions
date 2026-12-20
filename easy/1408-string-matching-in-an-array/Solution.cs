public class Solution
{
    public IList<string> StringMatching(string[] words)
    {
        var result = new List<string>();
        for (int i = 0; i < words.Length; i++)
        {
            for (int j = 0; j < words.Length; j++)
            {
                if (i != j && words[i].Length < words[j].Length
                    && words[j].Contains(words[i], StringComparison.Ordinal))
                {
                    result.Add(words[i]);
                    break;
                }
            }
        }
        return result;
    }
}
