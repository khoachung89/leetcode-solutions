public class Solution
{
    public string LongestPrefix(string s)
    {
        int n = s.Length;
        // pi[i]: length of the longest proper prefix of s[0..i] that is also its suffix.
        var pi = new int[n];
        int k = 0;
        for (int i = 1; i < n; i++)
        {
            while (k > 0 && s[i] != s[k]) k = pi[k - 1]; // next shorter border
            if (s[i] == s[k]) k++;
            pi[i] = k;
        }
        return s.Substring(0, pi[n - 1]);
    }
}
