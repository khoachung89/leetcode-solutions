public class Solution
{
    public int[] VowelStrings(string[] words, int[][] queries)
    {
        const string vowels = "aeiou";
        var prefix = new int[words.Length + 1]; // good words among words[0..i-1]
        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i];
            bool good = vowels.IndexOf(w[0]) >= 0 && vowels.IndexOf(w[w.Length - 1]) >= 0;
            prefix[i + 1] = prefix[i] + (good ? 1 : 0);
        }
        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
            ans[q] = prefix[queries[q][1] + 1] - prefix[queries[q][0]];
        return ans;
    }
}
