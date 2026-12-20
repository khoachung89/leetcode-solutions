using System.Text;

public class Solution
{
    public string LargestMerge(string word1, string word2)
    {
        int i = 0, j = 0;
        var sb = new StringBuilder();
        while (i < word1.Length && j < word2.Length)
        {
            // compare the whole remaining suffixes, not just the first letters
            int len = Math.Max(word1.Length - i, word2.Length - j);
            if (string.CompareOrdinal(word1, i, word2, j, len) > 0) sb.Append(word1[i++]);
            else sb.Append(word2[j++]);
        }
        sb.Append(word1, i, word1.Length - i);
        sb.Append(word2, j, word2.Length - j);
        return sb.ToString();
    }
}
