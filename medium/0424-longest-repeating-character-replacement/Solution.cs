public class Solution
{
    public int CharacterReplacement(string s, int k)
    {
        var count = new int[26];
        int left = 0;
        int maxFreq = 0; // highest count of one letter seen in any window so far
        for (int right = 0; right < s.Length; right++)
        {
            int idx = s[right] - 'A';
            count[idx]++;
            maxFreq = Math.Max(maxFreq, count[idx]);
            // window needs more than k replacements: slide it (keeps its size)
            if (right - left + 1 - maxFreq > k)
            {
                count[s[left] - 'A']--;
                left++;
            }
        }
        return s.Length - left;
    }
}
