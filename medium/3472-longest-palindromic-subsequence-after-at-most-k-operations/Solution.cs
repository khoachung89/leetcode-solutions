public class Solution
{
    public int LongestPalindromicSubsequence(string s, int k)
    {
        int n = s.Length, w = k + 1;
        // prev[j * w + r]: best length inside s[i+1..j] with at most r operations
        var prev = new int[n * w];
        for (int i = n - 1; i >= 0; i--)
        {
            var cur = new int[n * w];
            for (int r = 0; r < w; r++) cur[i * w + r] = 1;
            for (int j = i + 1; j < n; j++)
            {
                int d = Math.Abs(s[i] - s[j]);
                int c = Math.Min(d, 26 - d);
                for (int r = 0; r < w; r++)
                {
                    int best = Math.Max(cur[(j - 1) * w + r], prev[j * w + r]);
                    if (c <= r)
                    {
                        int inner = j - 1 > i ? prev[(j - 1) * w + r - c] : 0;
                        best = Math.Max(best, 2 + inner);
                    }
                    cur[j * w + r] = best;
                }
            }
            prev = cur;
        }
        return prev[(n - 1) * w + k];
    }
}
