public class Solution
{
    public string SmallestStringWithSwaps(string s, IList<IList<int>> pairs)
    {
        int n = s.Length;
        var parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]]; // path halving
                x = parent[x];
            }
            return x;
        }

        foreach (var p in pairs)
        {
            int ru = Find(p[0]), rv = Find(p[1]);
            if (ru != rv) parent[ru] = rv;
        }

        var groups = new Dictionary<int, List<int>>(); // root -> indices in increasing order
        for (int i = 0; i < n; i++)
        {
            int r = Find(i);
            if (!groups.TryGetValue(r, out var list)) groups[r] = list = new List<int>();
            list.Add(i);
        }

        var res = s.ToCharArray();
        foreach (var idx in groups.Values)
        {
            var letters = idx.Select(i => s[i]).ToArray();
            Array.Sort(letters);
            for (int k = 0; k < idx.Count; k++) res[idx[k]] = letters[k];
        }
        return new string(res);
    }
}
