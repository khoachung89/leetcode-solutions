public class Solution
{
    public IList<IList<string>> FindMismatchedSegments(string s1, string s2)
    {
        var res = new List<IList<string>>();
        int n = s1.Length, i = 0;
        while (i < n)
        {
            if (s1[i] == s2[i]) { i++; continue; }
            int j = i;
            while (j < n && s1[j] != s2[j]) j++;
            res.Add(new List<string> { s1.Substring(i, j - i), s2.Substring(i, j - i) });
            i = j;
        }
        return res;
    }
}
