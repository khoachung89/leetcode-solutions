public class Solution
{
    public IList<string> CommonChars(string[] words)
    {
        // common[i] = smallest count of letter i in any word seen so far
        var common = new int[26];
        Array.Fill(common, int.MaxValue);
        foreach (var w in words)
        {
            var cnt = new int[26];
            foreach (var ch in w) cnt[ch - 'a']++;
            for (int i = 0; i < 26; i++) common[i] = Math.Min(common[i], cnt[i]);
        }
        var ans = new List<string>();
        for (int i = 0; i < 26; i++)
            for (int t = 0; t < common[i]; t++) ans.Add(((char)('a' + i)).ToString());
        return ans;
    }
}
