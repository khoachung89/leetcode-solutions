public class Solution
{
    public string LastNonEmptyString(string s)
    {
        var count = new int[26];
        var last = new int[26];
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            count[c]++;
            last[c] = i;
        }
        int top = count.Max();
        // letters with the top count survive the last round, in order of their last position
        var keep = Enumerable.Range(0, 26).Where(c => count[c] == top).OrderBy(c => last[c]);
        return new string(keep.Select(c => (char)('a' + c)).ToArray());
    }
}
