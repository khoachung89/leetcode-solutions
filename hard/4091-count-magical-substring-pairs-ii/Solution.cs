public class Solution
{
    public long CountMagicalPairs(string s)
    {
        int n = s.Length;
        const int W = 27;
        // right[st * W + d] = number of substrings starting at st with exactly d distinct letters.
        var right = new int[n * W];
        var firsts = new List<int>(); // first occurrence of each letter at or after st, ascending
        for (int st = n - 1; st >= 0; st--)
        {
            char c = s[st];
            firsts.RemoveAll(p => s[p] == c);
            firsts.Insert(0, st);
            int m = firsts.Count;
            for (int d = 1; d <= m; d++)
            {
                int nxt = d < m ? firsts[d] : n;
                right[st * W + d] = nxt - firsts[d - 1];
            }
        }

        long ans = 0;
        var lasts = new List<int>(); // last occurrence of each letter at or before j, descending
        for (int j = 0; j < n - 1; j++)
        {
            char c = s[j];
            lasts.RemoveAll(p => s[p] == c);
            lasts.Insert(0, j);
            int m = lasts.Count;
            int b = (j + 1) * W;
            for (int d = 1; d <= m; d++)
            {
                int prv = d < m ? lasts[d] : -1;
                ans += (long)(lasts[d - 1] - prv) * right[b + d];
            }
        }
        return ans;
    }
}
