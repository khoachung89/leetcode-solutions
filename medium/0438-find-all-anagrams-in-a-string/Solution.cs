public class Solution
{
    public IList<int> FindAnagrams(string s, string p)
    {
        var result = new List<int>();
        int m = p.Length;
        if (m > s.Length) return result;
        var need = new int[26];
        foreach (char ch in p) need[ch - 'a']++;
        var window = new int[26];
        // matched = letters whose window count equals the needed count
        int matched = need.Count(c => c == 0);
        for (int right = 0; right < s.Length; right++)
        {
            int i = s[right] - 'a';
            window[i]++;
            if (window[i] == need[i]) matched++;
            else if (window[i] == need[i] + 1) matched--;
            int left = right - m;
            if (left >= 0) // drop the letter that left the window
            {
                int j = s[left] - 'a';
                window[j]--;
                if (window[j] == need[j]) matched++;
                else if (window[j] == need[j] - 1) matched--;
            }
            if (matched == 26) result.Add(right - m + 1);
        }
        return result;
    }
}
