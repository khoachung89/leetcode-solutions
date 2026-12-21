public class Solution
{
    public int LongestSubsequence(int[] nums)
    {
        int V = nums.Max();
        // best[v, d]: longest valid subsequence ending with value v whose last
        // difference is >= d (a single element counts for every d)
        var best = new int[V + 1, V + 1];
        var ext = new int[V + 1];
        int ans = 1;
        foreach (int x in nums)
        {
            Array.Clear(ext); // ext[d]: longest new subsequence ending at x with last difference exactly d
            for (int v = 1; v <= V; v++)
            {
                if (best[v, 0] > 0)
                {
                    int d = Math.Abs(x - v);
                    if (best[v, d] + 1 > ext[d]) ext[d] = best[v, d] + 1;
                }
            }
            int run = 1; // suffix maximum of ext, at least the single element x
            for (int d = V; d >= 0; d--)
            {
                if (ext[d] > run) run = ext[d];
                if (run > best[x, d]) best[x, d] = run;
            }
            ans = Math.Max(ans, best[x, 0]);
        }
        return ans;
    }
}
