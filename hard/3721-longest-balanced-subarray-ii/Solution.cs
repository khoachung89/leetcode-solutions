public class Solution
{
    private int[] mn = new int[0], mx = new int[0], lz = new int[0];

    public int LongestBalanced(int[] nums)
    {
        int n = nums.Length;
        mn = new int[4 * n];
        mx = new int[4 * n];
        lz = new int[4 * n];
        var last = new Dictionary<int, int>();
        int best = 0;
        for (int r = 0; r < n; r++)
        {
            int x = nums[r];
            int prev = last.TryGetValue(x, out int p) ? p : -1;
            last[x] = r;
            // f[l] = distinct evens - distinct odds in nums[l..r]
            Update(1, 0, n - 1, prev + 1, r, x % 2 == 0 ? 1 : -1);
            int l = LeftmostZero(1, 0, n - 1, r);
            if (l != -1 && r - l + 1 > best) best = r - l + 1;
        }
        return best;
    }

    private void Apply(int node, int v)
    {
        mn[node] += v;
        mx[node] += v;
        lz[node] += v;
    }

    private void Push(int node)
    {
        if (lz[node] != 0)
        {
            Apply(2 * node, lz[node]);
            Apply(2 * node + 1, lz[node]);
            lz[node] = 0;
        }
    }

    private void Update(int node, int lo, int hi, int l, int r, int v)
    {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r)
        {
            Apply(node, v);
            return;
        }
        Push(node);
        int mid = (lo + hi) / 2;
        Update(2 * node, lo, mid, l, r, v);
        Update(2 * node + 1, mid + 1, hi, l, r, v);
        mn[node] = Math.Min(mn[2 * node], mn[2 * node + 1]);
        mx[node] = Math.Max(mx[2 * node], mx[2 * node + 1]);
    }

    // first index l <= r with f[l] == 0 (f moves by at most 1 between neighbours)
    private int LeftmostZero(int node, int lo, int hi, int r)
    {
        if (lo > r) return -1;
        if (hi <= r && (mn[node] > 0 || mx[node] < 0)) return -1;
        if (lo == hi) return lo;
        Push(node);
        int mid = (lo + hi) / 2;
        int res = LeftmostZero(2 * node, lo, mid, r);
        if (res != -1) return res;
        return LeftmostZero(2 * node + 1, mid + 1, hi, r);
    }
}
