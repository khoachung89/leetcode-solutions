public class Solution
{
    public long MaxTotalValue(int[] nums, int k)
    {
        int n = nums.Length;
        var hi = new List<int[]> { (int[])nums.Clone() };
        var lo = new List<int[]> { (int[])nums.Clone() };
        for (int j = 1; (1 << j) <= n; j++)
        {
            int[] ph = hi[j - 1], pl = lo[j - 1];
            int half = 1 << (j - 1), size = n - (1 << j) + 1;
            var h = new int[size];
            var l = new int[size];
            for (int i = 0; i < size; i++)
            {
                h[i] = Math.Max(ph[i], ph[i + half]);
                l[i] = Math.Min(pl[i], pl[i + half]);
            }
            hi.Add(h);
            lo.Add(l);
        }
        long Value(int left, int right)
        {
            int b = 31 - System.Numerics.BitOperations.LeadingZeroCount((uint)(right - left + 1));
            int r = right - (1 << b) + 1;
            return (long)Math.Max(hi[b][left], hi[b][r]) - Math.Min(lo[b][left], lo[b][r]);
        }

        // Max-heap through negated priorities.
        var pq = new PriorityQueue<(int left, int right, long val), long>();
        for (int left = 0; left < n; left++)
        {
            long v = Value(left, n - 1);
            pq.Enqueue((left, n - 1, v), -v);
        }
        long total = 0;
        for (int t = 0; t < k; t++)
        {
            var (left, right, v) = pq.Dequeue();
            total += v;
            if (right > left)
            {
                long w = Value(left, right - 1);
                pq.Enqueue((left, right - 1, w), -w);
            }
        }
        return total;
    }
}
