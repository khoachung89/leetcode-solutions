public class Solution
{
    public int LongestSemiRepetitiveSubstring(string s)
    {
        int best = 1, left = 0, pairs = 0; // pairs: equal adjacent pairs inside s[left..right]
        for (int right = 1; right < s.Length; right++)
        {
            if (s[right] == s[right - 1]) pairs++;
            while (pairs > 1)
            {
                if (s[left] == s[left + 1]) pairs--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
