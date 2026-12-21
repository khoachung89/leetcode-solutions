public class Solution
{
    private int[] rank = Array.Empty<int>();
    private int[] tree = Array.Empty<int>();
    private int m, log;

    public int ShadowPairs(int[] nums)
    {
        // Pair (i, j) is valid when nums[i] < nums[j] and the open box
        // (i, j) x (nums[i], nums[j]) holds no point (k, nums[k]).
        int n = nums.Length;
        int[] vals = nums.Distinct().OrderBy(v => v).ToArray();
        m = vals.Length;
        rank = nums.Select(x => Array.BinarySearch(vals, x)).ToArray();
        tree = new int[m + 1];
        log = 0;
        while ((1 << (log + 1)) <= m) log++;
        return (int)Solve(0, n);
    }

    private void Add(int r, int d)
    {
        for (r++; r <= m; r += r & -r) tree[r] += d;
    }

    private int Below(int r) // number of stored ranks < r
    {
        int s = 0;
        for (; r > 0; r -= r & -r) s += tree[r];
        return s;
    }

    private int Kth(int k) // rank of the k-th smallest stored rank (1-based k)
    {
        int pos = 0;
        for (int j = log; j >= 0; j--)
        {
            int nxt = pos + (1 << j);
            if (nxt <= m && tree[nxt] < k)
            {
                pos = nxt;
                k -= tree[nxt];
            }
        }
        return pos;
    }

    private long Solve(int lo, int hi)
    {
        if (hi - lo < 2) return 0;
        int mid = (lo + hi) / 2;
        long res = Solve(lo, mid) + Solve(mid, hi);
        // Left point i: cap = smallest rank > rank[i] among left points after i (m if none).
        var left = new List<(int Cap, int R)>();
        for (int i = mid - 1; i >= lo; i--)
        {
            int c = Below(rank[i] + 1);
            left.Add((c < mid - 1 - i ? Kth(c + 1) : m, rank[i]));
            Add(rank[i], 1);
        }
        for (int i = lo; i < mid; i++) Add(rank[i], -1);
        // Right point j: floor = largest rank < rank[j] among right points before j (0 if none).
        var right = new List<(int R, int Floor)>();
        for (int j = mid; j < hi; j++)
        {
            int c = Below(rank[j]);
            right.Add((rank[j], c > 0 ? Kth(c) : 0));
            Add(rank[j], 1);
        }
        for (int j = mid; j < hi; j++) Add(rank[j], -1);
        // Count pairs with floor <= rank[i] < rank[j] <= cap.
        left.Sort((a, b) => b.Cap.CompareTo(a.Cap));
        right.Sort((a, b) => b.R.CompareTo(a.R));
        int k = 0;
        var active = new List<int>();
        foreach (var (b, floor) in right)
        {
            while (k < left.Count && left[k].Cap >= b)
            {
                Add(left[k].R, 1);
                active.Add(left[k].R);
                k++;
            }
            if (b > floor) res += Below(b) - Below(floor);
        }
        foreach (int r in active) Add(r, -1);
        return res;
    }
}
