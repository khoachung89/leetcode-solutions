public class Solution
{
    public int FindMinimumOperations(string s1, string s2, string s3)
    {
        // Deleting from the right keeps only prefixes, so the strings can only
        // meet on a common prefix; keep the longest one.
        int m = Math.Min(s1.Length, Math.Min(s2.Length, s3.Length));
        int k = 0;
        while (k < m && s1[k] == s2[k] && s2[k] == s3[k]) k++;
        if (k == 0) return -1; // the strings may not become empty
        return s1.Length + s2.Length + s3.Length - 3 * k;
    }
}
