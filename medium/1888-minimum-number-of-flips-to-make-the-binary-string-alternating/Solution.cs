public class Solution
{
    public int MinFlips(string s)
    {
        // Every rotation of s is a window of length n in s + s. Slide the window and
        // count mismatches against "0101..." aligned to absolute positions in s + s.
        int n = s.Length;
        string t = s + s;
        int best = n;
        int mismatch = 0;
        for (int i = 0; i < 2 * n; i++)
        {
            if (t[i] - '0' != i % 2) mismatch++;
            if (i >= n && t[i - n] - '0' != (i - n) % 2) mismatch--; // left the window
            if (i >= n - 1) best = Math.Min(best, Math.Min(mismatch, n - mismatch)); // either pattern
        }
        return best;
    }
}
