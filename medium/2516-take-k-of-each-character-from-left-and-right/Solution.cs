public class Solution
{
    public int TakeCharacters(string s, int k)
    {
        var total = new int[3];
        foreach (char ch in s) total[ch - 'a']++;
        if (Math.Min(total[0], Math.Min(total[1], total[2])) < k) return -1;
        // Keep the longest middle window that leaves at least k of each letter outside.
        var limit = new int[3];
        for (int i = 0; i < 3; i++) limit[i] = total[i] - k;
        var inside = new int[3];
        int best = 0, left = 0;
        for (int right = 0; right < s.Length; right++)
        {
            int c = s[right] - 'a';
            inside[c]++;
            while (inside[c] > limit[c])
            {
                inside[s[left] - 'a']--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return s.Length - best;
    }
}
