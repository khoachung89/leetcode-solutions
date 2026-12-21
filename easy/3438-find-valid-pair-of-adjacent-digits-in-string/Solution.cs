public class Solution
{
    public string FindValidPair(string s)
    {
        var cnt = new int[10];
        foreach (char ch in s) cnt[ch - '0']++;
        for (int i = 0; i + 1 < s.Length; i++)
        {
            int a = s[i] - '0', b = s[i + 1] - '0';
            if (a != b && cnt[a] == a && cnt[b] == b) return s.Substring(i, 2);
        }
        return "";
    }
}
