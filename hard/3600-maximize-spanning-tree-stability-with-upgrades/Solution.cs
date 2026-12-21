public class Solution
{
    public int MaxStability(int n, int[][] edges, int k)
    {
        // mandatory edges must not close a cycle
        var baseDsu = Enumerable.Range(0, n).ToArray();
        int mustMin = int.MaxValue;
        foreach (var e in edges)
        {
            if (e[3] == 0) continue;
            int a = Find(baseDsu, e[0]), b = Find(baseDsu, e[1]);
            if (a == b) return -1;
            baseDsu[a] = b;
            mustMin = Math.Min(mustMin, e[2]);
        }

        // can every edge of some spanning tree reach strength x?
        bool Feasible(int x)
        {
            if (mustMin < x) return false;
            var par = Enumerable.Range(0, n).ToArray();
            int comps = n;
            bool Join(int u, int v)
            {
                int a = Find(par, u), b = Find(par, v);
                if (a == b) return false;
                par[a] = b;
                comps--;
                return true;
            }
            foreach (var e in edges) if (e[3] == 1) Join(e[0], e[1]);
            foreach (var e in edges) if (e[3] == 0 && e[2] >= x) Join(e[0], e[1]);
            int used = 0;
            foreach (var e in edges)
                if (e[3] == 0 && e[2] < x && x <= 2L * e[2] && Join(e[0], e[1])) used++;
            return comps == 1 && used <= k;
        }

        if (!Feasible(1)) return -1;
        int lo = 1, hi = 2 * edges.Max(e => e[2]);
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (Feasible(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    private static int Find(int[] parent, int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
