public class Solution
{
    public int LongestValidSubstring(string word, IList<string> forbidden)
    {
        var banned = new HashSet<string>(forbidden);
        int maxLen = 0;
        foreach (var f in forbidden) maxLen = Math.Max(maxLen, f.Length);
        int best = 0;
        int left = 0; // every substring of word[left..right] is allowed
        for (int right = 0; right < word.Length; right++)
        {
            // only substrings ending at `right` are new; check the short ones
            int stop = Math.Max(left, right - maxLen + 1);
            for (int start = right; start >= stop; start--)
            {
                if (banned.Contains(word.Substring(start, right - start + 1)))
                {
                    left = start + 1;
                    break;
                }
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
