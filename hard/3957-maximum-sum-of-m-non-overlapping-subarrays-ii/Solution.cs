public class Solution
{
    private int n, l, r;
    private long[] P = Array.Empty<long>(), val = Array.Empty<long>();
    private int[] cnt = Array.Empty<int>(), dq = Array.Empty<int>();

    public long MaximumSum(int[] nums, int m, int l, int r)
    {
        n = nums.Length; this.l = l; this.r = r;
        P = new long[n + 1];
        for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
        dq = new int[n + 1];

        // Best single subarray with length in [l, r] (deque of prefix minima).
        long bestOne = long.MinValue;
        int head = 0, tail = 0;
        for (int i = l; i <= n; i++)
        {
            int t = i - l;
            while (tail > head && P[dq[tail - 1]] >= P[t]) tail--;
            dq[tail++] = t;
            while (dq[head] < i - r) head++;
            bestOne = Math.Max(bestOne, P[i] - P[dq[head]]);
        }
        if (bestOne <= 0) return bestOne;

        val = new long[n + 1];
        cnt = new int[n + 1];
        if (Run(0) <= m) return val[n];
        long lo = 0, hi = bestOne; // with lam = bestOne no subarray gains anything
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (Run(mid) <= m) hi = mid;
            else lo = mid + 1;
        }
        Run(lo);
        return val[n] + lo * m;
    }

    // Max of (sum - lam * count) over any set of subarrays; ties -> fewer subarrays.
    private int Run(long lam)
    {
        int head = 0, tail = 0;
        for (int i = 1; i <= n; i++)
        {
            val[i] = val[i - 1]; cnt[i] = cnt[i - 1];
            int t = i - l;
            if (t >= 0)
            {
                long key = val[t] - P[t]; int c = cnt[t];
                while (tail > head)
                {
                    int b = dq[tail - 1]; long kb = val[b] - P[b];
                    if (kb < key || (kb == key && cnt[b] >= c)) tail--;
                    else break;
                }
                dq[tail++] = t;
            }
            while (tail > head && dq[head] < i - r) head++;
            if (tail > head)
            {
                int b = dq[head];
                long v = val[b] - P[b] + P[i] - lam; int c = cnt[b] + 1;
                if (v > val[i] || (v == val[i] && c < cnt[i])) { val[i] = v; cnt[i] = c; }
            }
        }
        return cnt[n];
    }
}
