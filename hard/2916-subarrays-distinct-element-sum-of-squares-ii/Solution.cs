public class Solution
{
    long[] b1 = Array.Empty<long>(), b2 = Array.Empty<long>();
    int n;

    void Update(long[] tree, int i, long v)
    {
        for (; i <= n; i += i & -i) tree[i] += v;
    }

    long Query(long[] tree, int i)
    {
        long res = 0;
        for (; i > 0; i -= i & -i) res += tree[i];
        return res;
    }

    long Prefix(int i) => Query(b1, i) * i - Query(b2, i); // cnt[1] + ... + cnt[i]

    void RangeAdd(int lo, int hi)
    {
        Update(b1, lo, 1);
        Update(b1, hi + 1, -1);
        Update(b2, lo, lo - 1);
        Update(b2, hi + 1, -hi);
    }

    public int SumCounts(int[] nums)
    {
        const long MOD = 1_000_000_007;
        n = nums.Length;
        // two Fenwick trees give range add and range sum over cnt[l],
        // the number of distinct values in nums[l..r] for the current right end r
        b1 = new long[n + 2];
        b2 = new long[n + 2];
        var last = new Dictionary<int, int>();
        long squares = 0, ans = 0; // squares = sum of cnt[l]^2 over l <= r
        for (int r = 1; r <= n; r++)
        {
            int x = nums[r - 1];
            int p = last.GetValueOrDefault(x); // 1-based index of the previous x, 0 if none
            // left ends p+1..r gain one distinct value: (c+1)^2 - c^2 = 2c + 1
            long s = (Prefix(r) - Prefix(p)) % MOD;
            squares = (squares + 2 * s + (r - p)) % MOD;
            RangeAdd(p + 1, r);
            last[x] = r;
            ans = (ans + squares) % MOD;
        }
        return (int)ans;
    }
}
