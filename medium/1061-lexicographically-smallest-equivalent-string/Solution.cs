using System.Text;

public class Solution
{
    private readonly int[] parent = new int[26];

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public string SmallestEquivalentString(string s1, string s2, string baseStr)
    {
        // Union-find over the 26 letters; the root of each group is always its
        // smallest letter, so Find(c) is the best replacement for c.
        for (int i = 0; i < 26; i++) parent[i] = i;
        for (int i = 0; i < s1.Length; i++)
        {
            int ra = Find(s1[i] - 'a'), rb = Find(s2[i] - 'a');
            if (ra != rb) parent[Math.Max(ra, rb)] = Math.Min(ra, rb); // smaller letter is the root
        }
        var sb = new StringBuilder(baseStr.Length);
        foreach (char c in baseStr) sb.Append((char)('a' + Find(c - 'a')));
        return sb.ToString();
    }
}
