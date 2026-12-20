public class Solution
{
    private int[] ids = Array.Empty<int>();
    private int[] tree = Array.Empty<int>(); // Fenwick tree: which ids are "open" (large enough)
    private int m, top;

    public int[] ClosestRoom(int[][] rooms, int[][] queries)
    {
        ids = rooms.Select(r => r[0]).ToArray(); // room ids are distinct
        Array.Sort(ids);
        m = ids.Length;
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < m; i++) rank[ids[i]] = i + 1;
        tree = new int[m + 1];
        top = 1;
        while (top * 2 <= m) top *= 2;

        var bySize = rooms.OrderByDescending(r => r[1]).ToArray();
        var order = Enumerable.Range(0, queries.Length).OrderByDescending(q => queries[q][1]).ToArray();
        var ans = new int[queries.Length];
        Array.Fill(ans, -1);
        int j = 0, opened = 0;
        foreach (int q in order)
        {
            int preferred = queries[q][0], minSize = queries[q][1];
            while (j < m && bySize[j][1] >= minSize)
            {
                Add(rank[bySize[j][0]]);
                opened++;
                j++;
            }
            if (opened == 0) continue;
            int c = Prefix(UpperBound(preferred)); // open rooms with id <= preferred
            int best = -1;
            if (c > 0) best = Kth(c); // closest from below
            if (c < opened)
            {
                int above = Kth(c + 1); // closest from above
                if (best == -1 || (long)above - preferred < (long)preferred - best) best = above;
            }
            ans[q] = best;
        }
        return ans;
    }

    private void Add(int i)
    {
        for (; i <= m; i += i & -i) tree[i]++;
    }

    private int Prefix(int i)
    {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    }

    private int Kth(int k) // id of the k-th smallest open room
    {
        int pos = 0;
        for (int step = top; step > 0; step >>= 1)
        {
            if (pos + step <= m && tree[pos + step] < k)
            {
                pos += step;
                k -= tree[pos];
            }
        }
        return ids[pos];
    }

    private int UpperBound(int x)
    {
        int lo = 0, hi = m;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (ids[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
