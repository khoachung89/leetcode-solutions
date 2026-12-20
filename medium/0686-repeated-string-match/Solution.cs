public class Solution
{
    public int RepeatedStringMatch(string a, string b)
    {
        int n = a.Length, m = b.Length;
        // Failure function (KMP) of the pattern b.
        var fail = new int[m];
        for (int i = 1, k = 0; i < m; i++)
        {
            while (k > 0 && b[i] != b[k]) k = fail[k - 1];
            if (b[i] == b[k]) k++;
            fail[i] = k;
        }
        // Any match must start inside the first copy of a, so it ends within
        // n + m characters of the infinite string a + a + a + ...
        int j = 0;
        for (int i = 0; i < n + m; i++)
        {
            char c = a[i % n];
            while (j > 0 && c != b[j]) j = fail[j - 1];
            if (c == b[j]) j++;
            if (j == m) return i / n + 1; // copies needed to reach index i
        }
        return -1;
    }
}
