public class Solution
{
    public int CompareVersion(string version1, string version2)
    {
        int i = 0, j = 0, n1 = version1.Length, n2 = version2.Length;
        while (i < n1 || j < n2)
        {
            long a = 0; // a missing revision counts as 0
            while (i < n1 && version1[i] != '.') a = a * 10 + (version1[i++] - '0');
            long b = 0;
            while (j < n2 && version2[j] != '.') b = b * 10 + (version2[j++] - '0');
            if (a != b) return a < b ? -1 : 1;
            i++; // skip the dot
            j++;
        }
        return 0;
    }
}
