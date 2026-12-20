public class Solution
{
    public bool RepeatedSubstringPattern(string s)
    {
        int n = s.Length;
        // KMP prefix function: pi[i] = length of the longest proper prefix of s[0..i]
        // that is also a suffix of it.
        var pi = new int[n];
        for (int i = 1; i < n; i++)
        {
            int k = pi[i - 1];
            while (k > 0 && s[i] != s[k]) k = pi[k - 1];
            if (s[i] == s[k]) k++;
            pi[i] = k;
        }
        // The smallest period of s is n - pi[n - 1]; s is a repetition iff that period divides n.
        int border = pi[n - 1];
        return border > 0 && n % (n - border) == 0;
    }
}
