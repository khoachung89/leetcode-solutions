using System.Text;

public class Solution
{
    public string RepeatLimitedString(string s, int repeatLimit)
    {
        var cnt = new int[26];
        foreach (char ch in s) cnt[ch - 'a']++;
        var sb = new StringBuilder();
        int i = 25;
        while (i >= 0)
        {
            if (cnt[i] == 0) { i--; continue; }
            int take = Math.Min(cnt[i], repeatLimit);
            sb.Append((char)('a' + i), take);
            cnt[i] -= take;
            if (cnt[i] == 0) continue;
            int j = i - 1;
            while (j >= 0 && cnt[j] == 0) j--;
            if (j < 0) break;
            sb.Append((char)('a' + j));
            cnt[j]--;
        }
        return sb.ToString();
    }
}
