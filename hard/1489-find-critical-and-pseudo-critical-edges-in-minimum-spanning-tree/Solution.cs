public class Solution
{
    public IList<IList<int>> FindCriticalAndPseudoCriticalEdges(int n, int[][] edges)
    {
        int[] order = Enumerable.Range(0, edges.Length).OrderBy(i => edges[i][2]).ToArray();

        int MstWeight(int skip, int force)
        {
            var parent = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
            int Find(int x)
            {
                while (parent[x] != x)
                {
                    parent[x] = parent[parent[x]];
                    x = parent[x];
                }
                return x;
            }
            bool Union(int a, int b)
            {
                int ra = Find(a), rb = Find(b);
                if (ra == rb) return false;
                parent[ra] = rb;
                return true;
            }
            int total = 0, used = 0;
            if (force != -1)
            {
                Union(edges[force][0], edges[force][1]);
                total = edges[force][2];
                used = 1;
            }
            foreach (int i in order)
            {
                if (i == skip || i == force) continue;
                if (Union(edges[i][0], edges[i][1]))
                {
                    total += edges[i][2];
                    used++;
                }
            }
            return used == n - 1 ? total : int.MaxValue;
        }

        int best = MstWeight(-1, -1);
        var critical = new List<int>();
        var pseudo = new List<int>();
        for (int i = 0; i < edges.Length; i++)
        {
            if (MstWeight(i, -1) > best) critical.Add(i);
            else if (MstWeight(-1, i) == best) pseudo.Add(i);
        }
        return new List<IList<int>> { critical, pseudo };
    }
}
