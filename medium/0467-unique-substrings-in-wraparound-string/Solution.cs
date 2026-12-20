public class Solution
{
    public int FindSubstringInWraproundString(string s)
    {
        // longest[c]: length of the longest valid run ending with letter c; it equals the
        // number of distinct valid substrings that end with c.
        var longest = new int[26];
        int run = 0;
        for (int i = 0; i < s.Length; i++)
        {
            int cur = s[i] - 'a';
            if (i > 0 && (cur - (s[i - 1] - 'a') + 26) % 26 == 1) run++;
            else run = 1;
            longest[cur] = Math.Max(longest[cur], run);
        }
        return longest.Sum();
    }
}
