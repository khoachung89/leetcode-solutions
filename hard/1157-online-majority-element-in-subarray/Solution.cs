public class MajorityChecker
{
    private readonly int n;
    private readonly int[] arr;
    private readonly Dictionary<int, List<int>> pos = new(); // value -> sorted positions
    private readonly int[] cand; // segment tree of Boyer-Moore pairs
    private readonly int[] cnt;

    public MajorityChecker(int[] arr)
    {
        n = arr.Length;
        this.arr = arr;
        for (int i = 0; i < n; i++)
        {
            if (!pos.TryGetValue(arr[i], out var list)) pos[arr[i]] = list = new List<int>();
            list.Add(i);
        }
        cand = new int[4 * n];
        cnt = new int[4 * n];
        Build(1, 0, n - 1);
    }

    private static (int c, int k) Merge((int c, int k) a, (int c, int k) b)
    {
        if (a.c == b.c) return (a.c, a.k + b.k);
        return a.k >= b.k ? (a.c, a.k - b.k) : (b.c, b.k - a.k);
    }

    private void Build(int node, int lo, int hi)
    {
        if (lo == hi)
        {
            cand[node] = arr[lo];
            cnt[node] = 1;
            return;
        }
        int mid = (lo + hi) / 2;
        Build(2 * node, lo, mid);
        Build(2 * node + 1, mid + 1, hi);
        var m = Merge((cand[2 * node], cnt[2 * node]), (cand[2 * node + 1], cnt[2 * node + 1]));
        cand[node] = m.c;
        cnt[node] = m.k;
    }

    private (int c, int k) QueryTree(int node, int lo, int hi, int l, int r)
    {
        if (l <= lo && hi <= r) return (cand[node], cnt[node]);
        int mid = (lo + hi) / 2;
        if (r <= mid) return QueryTree(2 * node, lo, mid, l, r);
        if (l > mid) return QueryTree(2 * node + 1, mid + 1, hi, l, r);
        return Merge(QueryTree(2 * node, lo, mid, l, r), QueryTree(2 * node + 1, mid + 1, hi, l, r));
    }

    private static int LowerBound(List<int> a, int x)
    {
        int lo = 0, hi = a.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public int Query(int left, int right, int threshold)
    {
        int c = QueryTree(1, 0, n - 1, left, right).c;
        var p = pos[c];
        // The vote only proposes a candidate; verify its real count.
        int count = LowerBound(p, right + 1) - LowerBound(p, left);
        return count >= threshold ? c : -1;
    }
}
