public class Solution
{
    public string LastSubstring(string s)
    {
        int n = s.Length;
        int i = 0, j = 1, k = 0; // i: best start so far, j: challenger, k: length of the common prefix
        while (j + k < n)
        {
            if (s[i + k] == s[j + k])
            {
                k++;
                continue;
            }
            if (s[i + k] < s[j + k])
            {
                // Every start in i..i+k loses to the matching start in j..j+k.
                i = Math.Max(i + k + 1, j);
                j = i + 1;
            }
            else
            {
                // Every start in j..j+k loses to the matching start in i..i+k.
                j = j + k + 1;
            }
            k = 0;
        }
        return s.Substring(i);
    }
}
