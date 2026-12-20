public class Solution
{
    public int RearrangeCharacters(string s, string target)
    {
        var have = new int[26];
        var need = new int[26];
        foreach (char ch in s) have[ch - 'a']++;
        foreach (char ch in target) need[ch - 'a']++;
        int best = int.MaxValue;
        for (int c = 0; c < 26; c++)
        {
            if (need[c] > 0) best = Math.Min(best, have[c] / need[c]);
        }
        return best;
    }
}
