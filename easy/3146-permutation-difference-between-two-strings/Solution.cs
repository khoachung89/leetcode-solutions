public class Solution
{
    public int FindPermutationDifference(string s, string t)
    {
        var pos = new int[26];
        for (int i = 0; i < s.Length; i++) pos[s[i] - 'a'] = i;
        int total = 0;
        for (int j = 0; j < t.Length; j++) total += Math.Abs(pos[t[j] - 'a'] - j);
        return total;
    }
}
