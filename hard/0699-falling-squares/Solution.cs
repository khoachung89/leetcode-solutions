public class Solution
{
    private int[] top;  // max height in the node's range
    private int[] lazy; // pending "set the whole range to this height" (0 = none)

    public IList<int> FallingSquares(int[][] positions)
    {
        // Compress the first and last covered cell of every square; overlap of inclusive cell
        // ranges is preserved, so the segment tree only needs these points.
        var coords = positions.SelectMany(p => new[] { p[0], p[0] + p[1] - 1 }).Distinct().OrderBy(x => x).ToArray();
        var index = new Dictionary<int, int>();
        for (int i = 0; i < coords.Length; i++) index[coords[i]] = i;
        int m = coords.Length;
        top = new int[4 * m];
        lazy = new int[4 * m];

        var result = new List<int>();
        int best = 0;
        foreach (var p in positions)
        {
            int l = index[p[0]], r = index[p[0] + p[1] - 1];
            int h = Query(1, 0, m - 1, l, r) + p[1]; // lands on the highest point under it
            Assign(1, 0, m - 1, l, r, h);
            best = Math.Max(best, h);
            result.Add(best);
        }
        return result;
    }

    private void Push(int node)
    {
        if (lazy[node] == 0) return;
        for (int child = 2 * node; child <= 2 * node + 1; child++) top[child] = lazy[child] = lazy[node];
        lazy[node] = 0;
    }

    private int Query(int node, int lo, int hi, int l, int r)
    {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return top[node];
        Push(node);
        int mid = (lo + hi) / 2;
        return Math.Max(Query(2 * node, lo, mid, l, r), Query(2 * node + 1, mid + 1, hi, l, r));
    }

    private void Assign(int node, int lo, int hi, int l, int r, int h)
    {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r)
        {
            top[node] = lazy[node] = h;
            return;
        }
        Push(node);
        int mid = (lo + hi) / 2;
        Assign(2 * node, lo, mid, l, r, h);
        Assign(2 * node + 1, mid + 1, hi, l, r, h);
        top[node] = Math.Max(top[2 * node], top[2 * node + 1]);
    }
}
