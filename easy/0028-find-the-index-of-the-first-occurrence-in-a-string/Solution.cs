public class Solution
{
    public int StrStr(string haystack, string needle)
    {
        int m = needle.Length;
        // lps[i]: length of the longest proper prefix of needle[0..i] that is also its suffix
        var lps = new int[m];
        for (int i = 1, k = 0; i < m; i++)
        {
            while (k > 0 && needle[i] != needle[k]) k = lps[k - 1];
            if (needle[i] == needle[k]) k++;
            lps[i] = k;
        }
        // scan the haystack, k = how many needle chars currently match
        for (int i = 0, k = 0; i < haystack.Length; i++)
        {
            while (k > 0 && haystack[i] != needle[k]) k = lps[k - 1];
            if (haystack[i] == needle[k]) k++;
            if (k == m) return i - m + 1;
        }
        return -1;
    }
}
