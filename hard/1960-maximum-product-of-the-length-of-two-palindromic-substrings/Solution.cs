public class Solution
{
    public long MaxProduct(string s)
    {
        int n = s.Length;
        // Manacher (odd lengths): rad[i] = number of k >= 1 with s[i-k+1..i+k-1] a palindrome
        var rad = new int[n];
        int l = 0, r = -1;
        for (int i = 0; i < n; i++)
        {
            int k = i > r ? 1 : Math.Min(rad[l + r - i], r - i + 1);
            while (i - k >= 0 && i + k < n && s[i - k] == s[i + k]) k++;
            rad[i] = k;
            if (i + k - 1 > r)
            {
                l = i - k + 1;
                r = i + k - 1;
            }
        }

        // pre[i]: longest odd palindrome inside s[0..i]
        var pre = new int[n];
        for (int c = 0; c < n; c++)
        {
            int e = c + rad[c] - 1;
            pre[e] = Math.Max(pre[e], 2 * rad[c] - 1);
        }
        for (int i = n - 2; i >= 0; i--) pre[i] = Math.Max(pre[i], pre[i + 1] - 2);
        for (int i = 1; i < n; i++) pre[i] = Math.Max(pre[i], pre[i - 1]);

        // suf[i]: longest odd palindrome inside s[i..n-1]
        var suf = new int[n];
        for (int c = 0; c < n; c++)
        {
            int b = c - rad[c] + 1;
            suf[b] = Math.Max(suf[b], 2 * rad[c] - 1);
        }
        for (int i = 1; i < n; i++) suf[i] = Math.Max(suf[i], suf[i - 1] - 2);
        for (int i = n - 2; i >= 0; i--) suf[i] = Math.Max(suf[i], suf[i + 1]);

        long best = 0;
        for (int i = 0; i + 1 < n; i++) best = Math.Max(best, (long)pre[i] * suf[i + 1]);
        return best;
    }
}
