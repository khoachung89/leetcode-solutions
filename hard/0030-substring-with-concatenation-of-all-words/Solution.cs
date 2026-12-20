public class Solution
{
    public IList<int> FindSubstring(string s, string[] words)
    {
        int L = words[0].Length, n = words.Length;
        var need = new Dictionary<string, int>();
        foreach (var w in words) need[w] = need.GetValueOrDefault(w) + 1;
        var result = new List<int>();
        // words line up on one of L "tracks": starts offset, offset + L, offset + 2L, ...
        for (int offset = 0; offset < L; offset++)
        {
            var window = new Dictionary<string, int>();
            int left = offset, count = 0; // count = words currently in the window
            for (int right = offset; right + L <= s.Length; right += L)
            {
                string w = s.Substring(right, L);
                if (!need.ContainsKey(w))
                {
                    // no valid window can contain w: restart after it
                    window.Clear();
                    count = 0;
                    left = right + L;
                    continue;
                }
                window[w] = window.GetValueOrDefault(w) + 1;
                count++;
                while (window[w] > need[w])
                {
                    // too many copies of w: shrink from the left
                    window[s.Substring(left, L)]--;
                    left += L;
                    count--;
                }
                if (count == n)
                {
                    result.Add(left);
                    window[s.Substring(left, L)]--; // slide one word forward
                    left += L;
                    count--;
                }
            }
        }
        return result;
    }
}
