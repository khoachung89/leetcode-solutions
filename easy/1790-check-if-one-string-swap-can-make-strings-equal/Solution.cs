public class Solution
{
    public bool AreAlmostEqual(string s1, string s2)
    {
        var diff = new List<int>();
        for (int i = 0; i < s1.Length; i++)
        {
            if (s1[i] != s2[i])
            {
                diff.Add(i);
                if (diff.Count > 2) return false;
            }
        }
        if (diff.Count == 0) return true;
        if (diff.Count != 2) return false;
        int a = diff[0], b = diff[1];
        return s1[a] == s2[b] && s1[b] == s2[a];
    }
}
