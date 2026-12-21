public class Solution
{
    public long[] CountKConstraintSubstrings(string s, int k, int[][] queries)
    {
        int n = s.Length;
        // left[r]: smallest start such that s[left[r]..r] is valid (non-decreasing in r)
        var left = new int[n];
        var cnt = new int[2];
        int lo = 0;
        for (int r = 0; r < n; r++)
        {
            cnt[s[r] - '0']++;
            while (cnt[0] > k && cnt[1] > k)
            {
                cnt[s[lo] - '0']--;
                lo++;
            }
            left[r] = lo;
        }
        // pre[r + 1] = sum over ends e <= r of (e - left[e] + 1)
        var pre = new long[n + 1];
        for (int r = 0; r < n; r++) pre[r + 1] = pre[r] + r - left[r] + 1;
        // first[l]: first end e with left[e] > l (n if none)
        var first = new int[n];
        int e = 0;
        for (int l = 0; l < n; l++)
        {
            while (e < n && left[e] <= l) e++;
            first[l] = e;
        }
        var res = new long[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1];
            int j = Math.Min(r + 1, first[l]);
            long m = j - l; // ends l..j-1: every start from l works
            res[q] = m * (m + 1) / 2 + pre[r + 1] - pre[j];
        }
        return res;
    }
}
