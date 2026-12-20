public class Solution
{
    public bool EqualFrequency(string word)
    {
        var count = new int[26];
        foreach (char ch in word) count[ch - 'a']++;
        // Try removing one copy of each letter that occurs, and test whether the rest is balanced.
        for (int c = 0; c < 26; c++)
        {
            if (count[c] == 0) continue;
            count[c]--;
            var left = new HashSet<int>(count.Where(f => f > 0));
            count[c]++;
            if (left.Count <= 1) return true; // empty means the word was one letter long
        }
        return false;
    }
}
