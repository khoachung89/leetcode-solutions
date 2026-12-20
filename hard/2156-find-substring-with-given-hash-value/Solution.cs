public class Solution
{
    public string SubStrHash(string s, int power, int modulo, int k, int hashValue)
    {
        int n = s.Length;
        long p = power % modulo, m = modulo;
        long pk = 1; // weight of the character that leaves the window
        for (int j = 0; j < k; j++) pk = pk * p % m;
        long h = 0;
        int best = n - k;
        // Slide the window from right to left; products stay below 1e18.
        for (int i = n - 1; i >= 0; i--)
        {
            h = (h * p + (s[i] - 'a' + 1)) % m;
            if (i + k < n)
            {
                h = ((h - (s[i + k] - 'a' + 1) * pk) % m + m) % m;
            }
            if (i + k <= n && h == hashValue) best = i;
        }
        return s.Substring(best, k);
    }
}
