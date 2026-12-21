public class Solution
{
    public int CalculateScore(string word, string chars, int[] limits)
    {
        var count = new int[26];
        foreach (char ch in word) count[ch - 'a']++;
        int total = 0;
        // each listed letter scores its occurrences, capped at its limit
        for (int i = 0; i < chars.Length; i++) total += Math.Min(count[chars[i] - 'a'], limits[i]);
        return total;
    }
}
