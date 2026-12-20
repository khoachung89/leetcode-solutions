public class Solution
{
    public int LengthOfLongestSubstring(string s)
    {
        var last = new Dictionary<char, int>(); // char -> last index where it appeared
        int best = 0, left = 0;
        for (int right = 0; right < s.Length; right++)
        {
            char ch = s[right];
            // If ch repeats inside the window, move the left edge past its old position.
            if (last.TryGetValue(ch, out int prev) && prev >= left) left = prev + 1;
            last[ch] = right;
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
