public class Solution
{
    private int[] ones = Array.Empty<int>();   // number of 1s in each segment
    private bool[] flip = Array.Empty<bool>(); // pending flip for the children
    private int[] bits = Array.Empty<int>();

    public long[] HandleQuery(int[] nums1, int[] nums2, int[][] queries)
    {
        int n = nums1.Length;
        bits = nums1;
        ones = new int[4 * n];
        flip = new bool[4 * n];
        Build(1, 0, n - 1);
        long total = 0;
        foreach (int x in nums2) total += x;
        var answer = new List<long>();
        foreach (var q in queries)
        {
            if (q[0] == 1) Update(1, 0, n - 1, q[1], q[2]);
            else if (q[0] == 2) total += (long)q[1] * ones[1];
            else answer.Add(total);
        }
        return answer.ToArray();
    }

    private void Build(int node, int lo, int hi)
    {
        if (lo == hi)
        {
            ones[node] = bits[lo];
            return;
        }
        int mid = (lo + hi) / 2;
        Build(2 * node, lo, mid);
        Build(2 * node + 1, mid + 1, hi);
        ones[node] = ones[2 * node] + ones[2 * node + 1];
    }

    private void Apply(int node, int lo, int hi)
    {
        ones[node] = hi - lo + 1 - ones[node];
        flip[node] = !flip[node];
    }

    private void Update(int node, int lo, int hi, int l, int r)
    {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r)
        {
            Apply(node, lo, hi);
            return;
        }
        int mid = (lo + hi) / 2;
        if (flip[node])
        {
            Apply(2 * node, lo, mid);
            Apply(2 * node + 1, mid + 1, hi);
            flip[node] = false;
        }
        Update(2 * node, lo, mid, l, r);
        Update(2 * node + 1, mid + 1, hi, l, r);
        ones[node] = ones[2 * node] + ones[2 * node + 1];
    }
}
