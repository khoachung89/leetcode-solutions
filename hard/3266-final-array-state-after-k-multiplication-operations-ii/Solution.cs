public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long PowMod(long b, long e)
    {
        long r = 1;
        b %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    public int[] GetFinalState(int[] nums, int k, int multiplier)
    {
        if (multiplier == 1) return nums;
        int n = nums.Length;
        long mx = nums.Max();
        // priority = (value, index): smallest value first, first index on ties
        var pq = new PriorityQueue<(long v, int i), (long v, int i)>();
        for (int i = 0; i < n; i++) pq.Enqueue((nums[i], i), (nums[i], i));
        // phase 1: simulate until even the smallest value would pass the maximum when multiplied
        while (k > 0 && pq.Peek().v * multiplier <= mx)
        {
            var (v, i) = pq.Dequeue();
            var nv = (v * multiplier, i);
            pq.Enqueue(nv, nv);
            k--;
        }
        // phase 2: the operations now go round-robin in (value, index) order
        var order = new List<(long v, int i)>();
        while (pq.Count > 0) order.Add(pq.Dequeue());
        long full = k / n, extra = k % n;
        long b = PowMod(multiplier, full);
        var res = new int[n];
        for (int pos = 0; pos < n; pos++)
        {
            long f = pos < extra ? b * multiplier % MOD : b;
            res[order[pos].i] = (int)(order[pos].v % MOD * f % MOD);
        }
        return res;
    }
}
