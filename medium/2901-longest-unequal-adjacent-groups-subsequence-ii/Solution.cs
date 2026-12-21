public class Solution
{
    public IList<string> GetWordsInLongestSubsequence(string[] words, int[] groups)
    {
        int n = words.Length;
        var dp = new int[n];      // dp[i]: longest valid subsequence ending at word i
        var parent = new int[n];  // previous word in that subsequence
        for (int i = 0; i < n; i++)
        {
            dp[i] = 1;
            parent[i] = -1;
            for (int j = 0; j < i; j++)
            {
                if (groups[i] != groups[j] && dp[j] + 1 > dp[i] && OneApart(words[i], words[j]))
                {
                    dp[i] = dp[j] + 1;
                    parent[i] = j;
                }
            }
        }
        int best = 0;
        for (int i = 1; i < n; i++) if (dp[i] > dp[best]) best = i;
        var result = new List<string>();
        for (int i = best; i != -1; i = parent[i]) result.Add(words[i]);
        result.Reverse();
        return result;
    }

    private static bool OneApart(string a, string b)
    {
        if (a.Length != b.Length) return false;
        int diff = 0;
        for (int k = 0; k < a.Length; k++)
            if (a[k] != b[k] && ++diff > 1) return false;
        return diff == 1;
    }
}
