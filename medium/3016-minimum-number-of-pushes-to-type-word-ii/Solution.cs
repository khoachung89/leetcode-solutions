public class Solution
{
    public int MinimumPushes(string word)
    {
        var counts = new int[26];
        foreach (char ch in word) counts[ch - 'a']++;
        Array.Sort(counts, (a, b) => b.CompareTo(a));
        int total = 0;
        // The i-th most frequent letter (0-based) lands at position i / 8 on some key.
        for (int i = 0; i < 26; i++) total += counts[i] * (i / 8 + 1);
        return total;
    }
}
