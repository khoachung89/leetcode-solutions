public class Solution
{
    public long ValidSubstringCount(string word1, string word2)
    {
        var need = new int[26];
        foreach (char ch in word2) need[ch - 'a']++;
        int missing = word2.Length; // letters of word2 not yet covered by the window
        int n = word1.Length;
        long result = 0;
        int right = 0; // window is word1[left, right)
        for (int left = 0; left < n; left++)
        {
            while (right < n && missing > 0)
            {
                int c = word1[right] - 'a';
                if (need[c] > 0) missing--;
                need[c]--;
                right++;
            }
            if (missing > 0) break; // no window starting here (or later) covers word2
            result += n - right + 1; // any end from right-1 to n-1 works
            int d = word1[left] - 'a';
            need[d]++;
            if (need[d] > 0) missing++;
        }
        return result;
    }
}
