public class Solution
{
    private long[] _p = Array.Empty<long>();
    private long[] _pp = Array.Empty<long>();
    private int _n;

    public int RangeSum(int[] nums, int n, int left, int right)
    {
        const long MOD = 1_000_000_007;
        _n = n;
        _p = new long[n + 1];
        for (int i = 0; i < n; i++) _p[i + 1] = _p[i] + nums[i];
        _pp = new long[n + 2];
        for (int i = 0; i <= n; i++) _pp[i + 1] = _pp[i] + _p[i];
        long lowest = nums.Min();
        long result = SmallestSum(right, lowest) - SmallestSum(left - 1, lowest);
        return (int)(result % MOD);
    }

    // How many subarray sums are <= limit, and their total.
    private (long cnt, long total) CountAndSum(long limit)
    {
        long cnt = 0, total = 0;
        int i = 0;
        for (int j = 0; j < _n; j++)
        {
            while (_p[j + 1] - _p[i] > limit) i++;
            long k = j - i + 1;
            cnt += k;
            total += k * _p[j + 1] - (_pp[j + 1] - _pp[i]);
        }
        return (cnt, total);
    }

    // Sum of the k smallest subarray sums.
    private long SmallestSum(long k, long lowest)
    {
        if (k == 0) return 0;
        long lo = lowest, hi = _p[_n];
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (CountAndSum(mid).cnt >= k) hi = mid;
            else lo = mid + 1;
        }
        var (cnt, total) = CountAndSum(lo);
        return total - (cnt - k) * lo;
    }
}
