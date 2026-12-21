public class Solution
{
    public IList<int> FindWordsContaining(string[] words, char x)
    {
        var result = new List<int>();
        for (int i = 0; i < words.Length; i++)
        {
            if (words[i].IndexOf(x) >= 0) result.Add(i);
        }
        return result;
    }
}
