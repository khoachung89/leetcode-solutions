public class Solution
{
    public long MaximumSum(int[] nums, int m, int l, int r)
    {
        int n = nums.Length;
        var P = new long[n + 1];
        for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];

        // Best single subarray with length in [l, r] (deque of prefix minima).
        long bestOne = long.MinValue;
        var dq = new int[n + 1];
        int head = 0, tail = 0;
        for (int i = l; i <= n; i++)
        {
            int t = i - l;
            while (tail > head && P[dq[tail - 1]] >= P[t]) tail--;
            dq[tail++] = t;
            while (dq[head] < i - r) head++;
            bestOne = Math.Max(bestOne, P[i] - P[dq[head]]);
        }
        if (bestOne <= 0) return bestOne; // more subarrays can only lower the sum

        // prev[i] = best total using at most j - 1 subarrays inside nums[0..i)
        var prev = new long[n + 1];
        for (int layer = 0; layer < m; layer++)
        {
            var cur = new long[n + 1];
            head = 0; tail = 0;
            for (int i = 1; i <= n; i++)
            {
                cur[i] = cur[i - 1];
                int t = i - l;
                if (t >= 0)
                {
                    long key = prev[t] - P[t];
                    while (tail > head && prev[dq[tail - 1]] - P[dq[tail - 1]] <= key) tail--;
                    dq[tail++] = t;
                }
                while (tail > head && dq[head] < i - r) head++;
                if (tail > head) cur[i] = Math.Max(cur[i], prev[dq[head]] - P[dq[head]] + P[i]);
            }
            prev = cur;
        }
        return prev[n];
    }
}
