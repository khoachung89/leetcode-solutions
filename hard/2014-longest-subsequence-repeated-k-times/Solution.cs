public class Solution
{
    public string LongestSubsequenceRepeatedK(string s, int k)
    {
        var freq = new int[26];
        foreach (char ch in s) freq[ch - 'a']++;
        var letters = new List<char>();
        for (int c = 0; c < 26; c++) if (freq[c] >= k) letters.Add((char)('a' + c));

        // is t repeated k times a subsequence of s? greedy matching, wrapping around t
        bool Repeated(string t)
        {
            int i = 0, reps = 0;
            foreach (char ch in s)
            {
                if (ch != t[i]) continue;
                i++;
                if (i == t.Length)
                {
                    i = 0;
                    if (++reps == k) return true;
                }
            }
            return false;
        }

        string ans = "";
        var queue = new Queue<string>();
        queue.Enqueue("");
        // BFS by length; the last valid candidate is the longest and lexicographically largest
        while (queue.Count > 0)
        {
            string cur = queue.Dequeue();
            foreach (char c in letters)
            {
                string nxt = cur + c;
                if (Repeated(nxt))
                {
                    ans = nxt;
                    queue.Enqueue(nxt);
                }
            }
        }
        return ans;
    }
}
