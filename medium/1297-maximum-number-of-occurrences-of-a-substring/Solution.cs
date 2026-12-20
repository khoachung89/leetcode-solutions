public class Solution
{
    public int MaxFreq(string s, int maxLetters, int minSize, int maxSize)
    {
        // Any valid longer substring contains a valid substring of length minSize that
        // occurs at least as often, so only windows of length minSize matter.
        var letters = new int[26];
        int distinct = 0, best = 0;
        var seen = new Dictionary<string, int>();
        for (int i = 0; i < s.Length; i++)
        {
            int idx = s[i] - 'a';
            if (letters[idx]++ == 0) distinct++;
            if (i >= minSize) // drop the character that left the window
            {
                int outIdx = s[i - minSize] - 'a';
                if (--letters[outIdx] == 0) distinct--;
            }
            if (i >= minSize - 1 && distinct <= maxLetters)
            {
                string sub = s.Substring(i - minSize + 1, minSize);
                int c = seen.GetValueOrDefault(sub) + 1;
                seen[sub] = c;
                best = Math.Max(best, c);
            }
        }
        return best;
    }
}
