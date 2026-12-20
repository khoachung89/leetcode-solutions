public class Solution
{
    public int CountSubstrings(string s, string t)
    {
        int n = s.Length, m = t.Length;
        var left = new int[n + 1, m + 1];  // common run ending just before s[i] and t[j]
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
                if (s[i - 1] == t[j - 1]) left[i, j] = left[i - 1, j - 1] + 1;
        var right = new int[n + 1, m + 1]; // common run starting at s[i] and t[j]
        for (int i = n - 1; i >= 0; i--)
            for (int j = m - 1; j >= 0; j--)
                if (s[i] == t[j]) right[i, j] = right[i + 1, j + 1] + 1;
        int total = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (s[i] != t[j]) total += (left[i, j] + 1) * (right[i + 1, j + 1] + 1);
        return total;
    }
}
