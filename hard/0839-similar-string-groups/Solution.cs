public class Solution
{
    private int[] parent = Array.Empty<int>();

    public int NumSimilarGroups(string[] strs)
    {
        int n = strs.Length;
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int groups = n;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                int ri = Find(i), rj = Find(j);
                if (ri != rj && Similar(strs[i], strs[j]))
                {
                    parent[ri] = rj;
                    groups--;
                }
            }
        }
        return groups;
    }

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    // All words are anagrams, so equal or exactly two differing positions
    // means one swap turns a into b.
    private static bool Similar(string a, string b)
    {
        int diff = 0;
        for (int i = 0; i < a.Length; i++)
        {
            if (a[i] != b[i] && ++diff > 2) return false;
        }
        return diff == 0 || diff == 2;
    }
}
