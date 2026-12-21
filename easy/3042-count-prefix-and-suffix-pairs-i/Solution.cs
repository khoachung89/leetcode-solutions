public class Solution
{
    public int CountPrefixSuffixPairs(string[] words)
    {
        int count = 0;
        for (int j = 0; j < words.Length; j++)
        {
            for (int i = 0; i < j; i++)
            {
                if (words[j].StartsWith(words[i], StringComparison.Ordinal) &&
                    words[j].EndsWith(words[i], StringComparison.Ordinal)) count++;
            }
        }
        return count;
    }
}
