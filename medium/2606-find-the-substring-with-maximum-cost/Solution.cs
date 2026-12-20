public class Solution
{
    public int MaximumCostSubstring(string s, string chars, int[] vals)
    {
        var value = new int[26];
        for (int i = 0; i < 26; i++) value[i] = i + 1;
        for (int i = 0; i < chars.Length; i++) value[chars[i] - 'a'] = vals[i];
        int best = 0, cur = 0; // the empty substring costs 0
        foreach (char c in s)
        {
            cur = Math.Max(0, cur + value[c - 'a']);
            best = Math.Max(best, cur);
        }
        return best;
    }
}
