public class Solution
{
    public bool CheckStrings(string s1, string s2)
    {
        // Any permutation of the even indexes (and of the odd indexes) is reachable,
        // so compare letter counts separately for each parity.
        var cnt = new int[2, 26];
        for (int i = 0; i < s1.Length; i++)
        {
            cnt[i & 1, s1[i] - 'a']++;
            cnt[i & 1, s2[i] - 'a']--;
        }
        foreach (int c in cnt)
            if (c != 0) return false;
        return true;
    }
}
