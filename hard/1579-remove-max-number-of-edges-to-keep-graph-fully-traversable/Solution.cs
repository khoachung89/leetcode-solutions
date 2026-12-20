public class Solution
{
    private class Dsu
    {
        private readonly int[] parent;
        public int Comps;

        public Dsu(int n)
        {
            parent = new int[n + 1];
            for (int i = 0; i <= n; i++) parent[i] = i;
            Comps = n;
        }

        private int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        public bool Union(int a, int b)
        {
            int ra = Find(a), rb = Find(b);
            if (ra == rb) return false;
            parent[ra] = rb;
            Comps--;
            return true;
        }
    }

    public int MaxNumEdgesToRemove(int n, int[][] edges)
    {
        var alice = new Dsu(n);
        var bob = new Dsu(n);
        int used = 0;
        // Shared edges first: one of them can replace two private edges.
        foreach (var e in edges)
        {
            if (e[0] != 3) continue;
            bool a = alice.Union(e[1], e[2]);
            bool b = bob.Union(e[1], e[2]);
            if (a || b) used++;
        }
        foreach (var e in edges)
        {
            if (e[0] == 1 && alice.Union(e[1], e[2])) used++;
            else if (e[0] == 2 && bob.Union(e[1], e[2])) used++;
        }
        if (alice.Comps != 1 || bob.Comps != 1) return -1;
        return edges.Length - used;
    }
}
