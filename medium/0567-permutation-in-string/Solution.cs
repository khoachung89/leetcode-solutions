public class Solution
{
    public bool CheckInclusion(string s1, string s2)
    {
        int k = s1.Length;
        if (k > s2.Length) return false;
        // need[ch] = count in s1 minus count in the current window of s2.
        var need = new int[26];
        for (int i = 0; i < k; i++)
        {
            need[s1[i] - 'a']++;
            need[s2[i] - 'a']--;
        }
        int diff = need.Count(v => v != 0); // letters whose counts still differ
        if (diff == 0) return true;
        void Update(int idx, int delta)
        {
            if (need[idx] == 0) diff++;
            need[idx] += delta;
            if (need[idx] == 0) diff--;
        }
        for (int i = k; i < s2.Length; i++)
        {
            // Slide by one: s2[i] enters the window, s2[i - k] leaves it.
            Update(s2[i] - 'a', -1);
            Update(s2[i - k] - 'a', 1);
            if (diff == 0) return true;
        }
        return false;
    }
}
