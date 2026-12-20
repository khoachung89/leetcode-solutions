public class Solution
{
    public int MaxProduct(string s)
    {
        int n = s.Length, size = 1 << n, full = size - 1;
        var palLen = new int[size]; // subsequence length if palindrome, else 0
        var idx = new int[n];
        for (int mask = 1; mask < size; mask++)
        {
            int k = 0;
            for (int i = 0; i < n; i++) if (((mask >> i) & 1) != 0) idx[k++] = i;
            int lo = 0, hi = k - 1;
            while (lo < hi && s[idx[lo]] == s[idx[hi]]) { lo++; hi--; }
            if (lo >= hi) palLen[mask] = k;
        }
        // best[mask] = longest palindromic subsequence using only positions inside mask
        var best = (int[])palLen.Clone();
        for (int mask = 1; mask < size; mask++)
            for (int i = 0; i < n; i++)
                if (((mask >> i) & 1) != 0) best[mask] = Math.Max(best[mask], best[mask ^ (1 << i)]);
        int ans = 0;
        for (int mask = 1; mask < size; mask++)
            if (palLen[mask] > 0) ans = Math.Max(ans, palLen[mask] * best[full ^ mask]);
        return ans;
    }
}
