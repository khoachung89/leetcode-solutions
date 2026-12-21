public class Solution
{
    public int MaximumLengthSubstring(string s)
    {
        var count = new int[26];
        int best = 0, left = 0;
        for (int right = 0; right < s.Length; right++)
        {
            int c = s[right] - 'a';
            count[c]++;
            while (count[c] > 2) // only the new character can be over the limit
            {
                count[s[left] - 'a']--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
