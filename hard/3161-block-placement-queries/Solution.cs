public class Solution
{
    private int size;
    private int[] tree = Array.Empty<int>();
    private int[] parent = Array.Empty<int>();

    public IList<bool> GetResults(int[][] queries)
    {
        size = 0;
        foreach (var q in queries) size = Math.Max(size, q[1] + 1);
        var isObstacle = new bool[size];
        isObstacle[0] = true; // virtual obstacle at 0
        foreach (var q in queries) if (q[0] == 1) isObstacle[q[1]] = true;

        // doubly linked list over the final obstacles
        var prv = new int[size];
        var nxt = new int[size];
        Array.Fill(prv, -1);
        Array.Fill(nxt, -1);
        int last = 0;
        for (int p = 1; p < size; p++)
        {
            if (!isObstacle[p]) continue;
            prv[p] = last;
            nxt[last] = p;
            last = p;
        }

        // max segment tree: at obstacle p, the gap p - previous obstacle
        tree = new int[2 * size];
        for (int p = 1; p < size; p++) if (isObstacle[p]) tree[size + p] = p - prv[p];
        for (int i = size - 1; i > 0; i--) tree[i] = Math.Max(tree[2 * i], tree[2 * i + 1]);

        // union-find to the left: Find(x) = largest active obstacle <= x
        parent = new int[size];
        for (int p = 0; p < size; p++) parent[p] = isObstacle[p] ? p : p - 1;

        var answers = new List<bool>();
        for (int i = queries.Length - 1; i >= 0; i--)
        {
            var q = queries[i];
            if (q[0] == 1)
            {
                int p = q[1], a = prv[p], b = nxt[p];
                Update(p, 0);
                nxt[a] = b;
                if (b != -1)
                {
                    prv[b] = a;
                    Update(b, b - a);
                }
                parent[p] = p - 1;
            }
            else
            {
                int x = q[1];
                int left = Find(x);
                answers.Add(Math.Max(Query(0, left), x - left) >= q[2]);
            }
        }
        answers.Reverse();
        return answers;
    }

    private void Update(int i, int value)
    {
        i += size;
        tree[i] = value;
        for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.Max(tree[2 * i], tree[2 * i + 1]);
    }

    private int Query(int lo, int hi)
    {
        int best = 0;
        for (lo += size, hi += size + 1; lo < hi; lo >>= 1, hi >>= 1)
        {
            if ((lo & 1) == 1) best = Math.Max(best, tree[lo++]);
            if ((hi & 1) == 1) best = Math.Max(best, tree[--hi]);
        }
        return best;
    }

    private int Find(int x)
    {
        int root = x;
        while (parent[root] != root) root = parent[root];
        while (parent[x] != root)
        {
            int up = parent[x];
            parent[x] = root;
            x = up;
        }
        return root;
    }
}
