public class Solution
{
    public int[] CountWordOccurrences(string[] chunks, string[] queries)
    {
        string s = string.Concat(chunks);
        int n = s.Length;
        static bool IsLetter(char ch) => ch >= 'a' && ch <= 'z';
        var counts = new Dictionary<string, int>();
        void Add(string w) => counts[w] = counts.GetValueOrDefault(w) + 1;
        int start = -1; // start of the current word, -1 when outside a word
        for (int i = 0; i < n; i++)
        {
            char ch = s[i];
            bool joiner = ch == '-' && i > 0 && i < n - 1 && IsLetter(s[i - 1]) && IsLetter(s[i + 1]);
            if (IsLetter(ch) || joiner)
            {
                if (start < 0) start = i;
            }
            else if (start >= 0)
            {
                Add(s.Substring(start, i - start));
                start = -1;
            }
        }
        if (start >= 0) Add(s.Substring(start));
        var ans = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++) ans[i] = counts.GetValueOrDefault(queries[i]);
        return ans;
    }
}
