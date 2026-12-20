using System.Text;

public class Solution
{
    public string ShortestCommonSupersequence(string str1, string str2)
    {
        int m = str1.Length, n = str2.Length;
        // dp[i, j] = length of the LCS of the suffixes str1[i..] and str2[j..]
        var dp = new int[m + 1, n + 1];
        for (int i = m - 1; i >= 0; i--)
            for (int j = n - 1; j >= 0; j--)
                dp[i, j] = str1[i] == str2[j] ? dp[i + 1, j + 1] + 1 : Math.Max(dp[i + 1, j], dp[i, j + 1]);
        // walk forward: a shared LCS character is written once, every other character once each
        var sb = new StringBuilder(m + n);
        int a = 0, b = 0;
        while (a < m && b < n)
        {
            if (str1[a] == str2[b])
            {
                sb.Append(str1[a]);
                a++;
                b++;
            }
            else if (dp[a + 1, b] >= dp[a, b + 1]) sb.Append(str1[a++]); // str1[a] is not in the LCS we follow
            else sb.Append(str2[b++]);
        }
        sb.Append(str1, a, m - a).Append(str2, b, n - b);
        return sb.ToString();
    }
}
