using System.Text;

public class Solution
{
    public string LexGreaterPermutation(string s, string target)
    {
        int n = s.Length;
        var cnt = new int[26];
        foreach (char c in s) cnt[c - 'a']++;
        // longest prefix of target that the letters of s can spell
        int p = 0;
        while (p < n && cnt[target[p] - 'a'] > 0)
        {
            cnt[target[p] - 'a']--;
            p++;
        }
        // try to keep target[:i] and put a bigger letter at i, longest i first
        for (int i = Math.Min(p, n - 1); i >= 0; i--)
        {
            int t = target[i] - 'a';
            if (i < p) cnt[t]++; // give back target[i]; cnt now holds what is left after target[:i]
            for (int c = t + 1; c < 26; c++)
            {
                if (cnt[c] == 0) continue;
                cnt[c]--;
                var sb = new StringBuilder(target, 0, i, n);
                sb.Append((char)('a' + c));
                for (int x = 0; x < 26; x++) sb.Append((char)('a' + x), cnt[x]);
                return sb.ToString();
            }
        }
        return "";
    }
}
