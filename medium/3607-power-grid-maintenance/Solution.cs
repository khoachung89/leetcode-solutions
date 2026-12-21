public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int[] ProcessQueries(int c, int[][] connections, int[][] queries)
    {
        parent = new int[c + 1];
        for (int i = 0; i <= c; i++) parent[i] = i;
        foreach (var e in connections)
        {
            int ra = Find(e[0]), rb = Find(e[1]);
            if (ra != rb) parent[ra] = rb;
        }

        // members of each grid in increasing id order, with a pointer that only moves
        // forward (a station never comes back online)
        var members = new List<int>[c + 1];
        for (int x = 1; x <= c; x++)
        {
            int r = Find(x);
            members[r] ??= new List<int>();
            members[r].Add(x);
        }
        var ptr = new int[c + 1];
        var offline = new bool[c + 1];

        var ans = new List<int>();
        foreach (var q in queries)
        {
            int kind = q[0], x = q[1];
            if (kind == 2)
            {
                offline[x] = true;
                continue;
            }
            if (!offline[x])
            {
                ans.Add(x);
                continue;
            }
            int root = Find(x);
            var lst = members[root];
            int p = ptr[root];
            while (p < lst.Count && offline[lst[p]]) p++;
            ptr[root] = p;
            ans.Add(p < lst.Count ? lst[p] : -1);
        }
        return ans.ToArray();
    }
}
