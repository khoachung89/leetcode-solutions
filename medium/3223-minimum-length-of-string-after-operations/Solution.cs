public class Solution
{
    public int MinimumLength(string s)
    {
        var cnt = new int[26];
        foreach (char ch in s) cnt[ch - 'a']++;
        int res = 0;
        // a letter seen c times can be cut down to 1 (c odd) or 2 (c even)
        foreach (int c in cnt) if (c > 0) res += c % 2 == 1 ? 1 : 2;
        return res;
    }
}
