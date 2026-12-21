public class Solution
{
    private int n;
    private int[] nums;
    // Per node: good pairs inside, first and last peak (-1 if none); node range is implicit.
    private long[] cnt;
    private int[] fp, lp;

    public long[] CountOfPeaks(int[] nums, int[][] queries)
    {
        this.nums = nums;
        n = nums.Length;
        cnt = new long[4 * n];
        fp = new int[4 * n];
        lp = new int[4 * n];
        Build(1, 0, n - 1);
        var answer = new List<long>();
        foreach (var q in queries)
        {
            if (q[0] == 1)
            {
                answer.Add(Query(1, 0, n - 1, q[1], q[2]).Cnt);
            }
            else
            {
                nums[q[1]] = q[2];
                // Only the peak status of x - 1, x and x + 1 can change.
                for (int p = q[1] - 1; p <= q[1] + 1; p++)
                    if (p >= 0 && p < n) Update(1, 0, n - 1, p);
            }
        }
        return answer.ToArray();
    }

    private bool IsPeak(int i) => i > 0 && i < n - 1 && nums[i] > nums[i - 1] && nums[i] > nums[i + 1];

    // Good pairs crossing from [loA, hiA] (last peak lpA) into [loB, hiB] (first peak fpB):
    // a crossing pair is bad when no peak lies strictly between its ends.
    private static long Cross(int loA, int hiA, int lpA, int loB, int hiB, int fpB)
    {
        long lenA = hiA - loA + 1, lenB = hiB - loB + 1;
        long badI = lpA >= 0 ? hiA - lpA + 1 : lenA;
        long badJ = fpB >= 0 ? fpB - loB + 1 : lenB;
        return lenA * lenB - badI * badJ;
    }

    private void SetLeaf(int node, int i)
    {
        int p = IsPeak(i) ? i : -1;
        cnt[node] = 0;
        fp[node] = p;
        lp[node] = p;
    }

    private void Pull(int node, int lo, int mid, int hi)
    {
        int a = 2 * node, b = 2 * node + 1;
        cnt[node] = cnt[a] + cnt[b] + Cross(lo, mid, lp[a], mid + 1, hi, fp[b]);
        fp[node] = fp[a] >= 0 ? fp[a] : fp[b];
        lp[node] = lp[b] >= 0 ? lp[b] : lp[a];
    }

    private void Build(int node, int lo, int hi)
    {
        if (lo == hi) { SetLeaf(node, lo); return; }
        int mid = (lo + hi) / 2;
        Build(2 * node, lo, mid);
        Build(2 * node + 1, mid + 1, hi);
        Pull(node, lo, mid, hi);
    }

    private void Update(int node, int lo, int hi, int pos)
    {
        if (lo == hi) { SetLeaf(node, lo); return; }
        int mid = (lo + hi) / 2;
        if (pos <= mid) Update(2 * node, lo, mid, pos);
        else Update(2 * node + 1, mid + 1, hi, pos);
        Pull(node, lo, mid, hi);
    }

    private (long Cnt, int Fp, int Lp, int Lo, int Hi) Query(int node, int lo, int hi, int l, int r)
    {
        if (l <= lo && hi <= r) return (cnt[node], fp[node], lp[node], lo, hi);
        int mid = (lo + hi) / 2;
        if (r <= mid) return Query(2 * node, lo, mid, l, r);
        if (l > mid) return Query(2 * node + 1, mid + 1, hi, l, r);
        var A = Query(2 * node, lo, mid, l, r);
        var B = Query(2 * node + 1, mid + 1, hi, l, r);
        return (A.Cnt + B.Cnt + Cross(A.Lo, A.Hi, A.Lp, B.Lo, B.Hi, B.Fp),
                A.Fp >= 0 ? A.Fp : B.Fp, B.Lp >= 0 ? B.Lp : A.Lp, A.Lo, B.Hi);
    }
}
