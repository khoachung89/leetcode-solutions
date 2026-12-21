public class Solution
{
    public IList<string> GetLongestSubsequence(string[] words, int[] groups)
    {
        // Take the first word of every run of equal neighbouring groups.
        var result = new List<string>();
        for (int i = 0; i < words.Length; i++)
            if (i == 0 || groups[i] != groups[i - 1]) result.Add(words[i]);
        return result;
    }
}
