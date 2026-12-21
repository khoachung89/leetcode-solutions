public class Solution
{
    private List<int> left = new List<int> { 0 }, right = new List<int> { 0 }, cnt = new List<int> { 0 };
    private List<long> sm = new List<long> { 0 }; // node 0 is the empty tree

    public long[] MinOperations(int[] nums, int k, int[][] queries)
    {
        int n = nums.Length;
        // brk[i]: how many neighbours (j-1, j) with j <= i have different remainders mod k.
        var brk = new int[n];
        for (int i = 1; i < n; i++) brk[i] = brk[i - 1] + (nums[i] % k != nums[i - 1] % k ? 1 : 0);

        var vals = nums.Distinct().OrderBy(v => v).ToArray();
        int m = vals.Length;
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < m; i++) rank[vals[i]] = i;

        // Persistent segment tree over value ranks; version i holds nums[0..i).
        var roots = new int[n + 1];
        for (int i = 0; i < n; i++) roots[i + 1] = Insert(roots[i], 0, m - 1, rank[nums[i]], nums[i]);

        var res = new long[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1];
            if (brk[r] - brk[l] > 0) { res[q] = -1; continue; }
            int size = r - l + 1;
            int a = roots[l], b = roots[r + 1];
            // Walk down to the median, collecting count and sum of everything to its left.
            int want = size / 2, lo = 0, hi = m - 1;
            long belowCnt = 0, belowSum = 0;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                int c = cnt[left[b]] - cnt[left[a]];
                if (want < c)
                {
                    a = left[a]; b = left[b]; hi = mid;
                }
                else
                {
                    want -= c;
                    belowCnt += c;
                    belowSum += sm[left[b]] - sm[left[a]];
                    a = right[a]; b = right[b]; lo = mid + 1;
                }
            }
            long med = vals[lo];
            long total = sm[roots[r + 1]] - sm[roots[l]];
            long aboveCnt = size - belowCnt;
            long aboveSum = total - belowSum;
            long ops = med * belowCnt - belowSum + (aboveSum - med * aboveCnt);
            res[q] = ops / k;
        }
        return res;
    }

    private int Insert(int prev, int lo, int hi, int pos, long v)
    {
        int node = cnt.Count;
        left.Add(left[prev]);
        right.Add(right[prev]);
        cnt.Add(cnt[prev] + 1);
        sm.Add(sm[prev] + v);
        if (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (pos <= mid) left[node] = Insert(left[prev], lo, mid, pos, v);
            else right[node] = Insert(right[prev], mid + 1, hi, pos, v);
        }
        return node;
    }
}
