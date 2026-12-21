public class Solution
{
    public int LongestBalanced(string s)
    {
        int n = s.Length, best = 0;
        for (int i = 0; i < n; i++)
        {
            var cnt = new int[26];
            int distinct = 0, top = 0;
            for (int j = i; j < n; j++)
            {
                int c = s[j] - 'a';
                if (cnt[c] == 0) distinct++;
                cnt[c]++;
                top = Math.Max(top, cnt[c]);
                // balanced: every present letter has the top count
                if (top * distinct == j - i + 1) best = Math.Max(best, j - i + 1);
            }
        }
        return best;
    }
}
