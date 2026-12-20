public class Solution
{
    public bool CheckPartitioning(string s)
    {
        int n = s.Length;
        // pal[i, j]: s[i..j] is a palindrome; fill rows bottom-up so pal[i+1, j-1] is ready
        var pal = new bool[n, n];
        for (int i = n - 1; i >= 0; i--)
        {
            for (int j = i; j < n; j++)
            {
                if (s[i] == s[j] && (j - i < 2 || pal[i + 1, j - 1])) pal[i, j] = true;
            }
        }
        // first part s[0..i-1], middle s[i..j], last s[j+1..n-1]; all non-empty
        for (int i = 1; i < n - 1; i++)
        {
            if (!pal[0, i - 1]) continue;
            for (int j = i; j < n - 1; j++)
            {
                if (pal[i, j] && pal[j + 1, n - 1]) return true;
            }
        }
        return false;
    }
}
