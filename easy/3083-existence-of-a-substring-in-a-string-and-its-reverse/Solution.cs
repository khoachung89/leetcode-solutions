public class Solution
{
    public bool IsSubstringPresent(string s)
    {
        // seen[a, b]: the pair "ab" occurs in s
        var seen = new bool[26, 26];
        for (int i = 0; i + 1 < s.Length; i++) seen[s[i] - 'a', s[i + 1] - 'a'] = true;
        // every length-2 piece of reverse(s) is some pair of s read backwards
        for (int i = 0; i + 1 < s.Length; i++)
            if (seen[s[i + 1] - 'a', s[i] - 'a']) return true;
        return false;
    }
}
