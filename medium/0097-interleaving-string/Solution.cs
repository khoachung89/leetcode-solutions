public class Solution
{
    public bool IsInterleave(string s1, string s2, string s3)
    {
        int m = s1.Length, n = s2.Length;
        if (m + n != s3.Length) return false;
        // ok[j] for the current i: can s1[0..i) and s2[0..j) form s3[0..i+j)?
        var ok = new bool[n + 1];
        for (int i = 0; i <= m; i++)
        {
            for (int j = 0; j <= n; j++)
            {
                if (i == 0 && j == 0)
                {
                    ok[j] = true;
                    continue;
                }
                char c = s3[i + j - 1];
                bool fromS1 = i > 0 && ok[j] && s1[i - 1] == c; // ok[j] still holds row i-1
                bool fromS2 = j > 0 && ok[j - 1] && s2[j - 1] == c; // ok[j-1] already holds row i
                ok[j] = fromS1 || fromS2;
            }
        }
        return ok[n];
    }
}
