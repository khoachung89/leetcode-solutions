public class Solution
{
    private int size;
    private long[] tot = Array.Empty<long>(), pre = Array.Empty<long>(), suf = Array.Empty<long>(), best = Array.Empty<long>();

    // each node: total, best prefix, best suffix, best subarray (prefix/suffix may be empty;
    // best is >= 0 here, which is safe because some element is >= 0)
    private void SetLeaf(int i, long v)
    {
        int p = size + i;
        tot[p] = v;
        pre[p] = suf[p] = best[p] = Math.Max(v, 0);
        p >>= 1;
        while (p > 0)
        {
            int l = 2 * p, r = l + 1;
            tot[p] = tot[l] + tot[r];
            pre[p] = Math.Max(pre[l], tot[l] + pre[r]);
            suf[p] = Math.Max(suf[r], tot[r] + suf[l]);
            best[p] = Math.Max(Math.Max(best[l], best[r]), suf[l] + pre[r]);
            p >>= 1;
        }
    }

    public long MaxSubarraySum(int[] nums)
    {
        int top = nums.Max();
        if (top < 0) return top; // removing never beats the single largest element
        int n = nums.Length;
        size = 1;
        while (size < n) size *= 2;
        tot = new long[2 * size];
        pre = new long[2 * size];
        suf = new long[2 * size];
        best = new long[2 * size];
        for (int i = 0; i < n; i++) SetLeaf(i, nums[i]);
        long ans = best[1];
        var positions = new Dictionary<int, List<int>>();
        for (int i = 0; i < n; i++)
        {
            if (nums[i] < 0)
            {
                if (!positions.TryGetValue(nums[i], out var list)) positions[nums[i]] = list = new List<int>();
                list.Add(i);
            }
        }
        foreach (var (v, idx) in positions)
        {
            foreach (int i in idx) SetLeaf(i, 0); // deleting v is the same as turning it into 0
            ans = Math.Max(ans, best[1]);
            foreach (int i in idx) SetLeaf(i, v);
        }
        return ans;
    }
}
