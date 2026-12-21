public class Solution
{
    public int MaxProduct(int[] nums, int k, int limit)
    {
        int total = nums.Sum();
        if (Math.Abs(k) > total) return -1; // the alternating sum can never get that far
        long over = limit + 1L; // every product above limit collapses to this value
        long P = limit + 2L;
        // state code = ((sum + total) * 2 + parity) * P + product; parity 1 means the next sign is minus
        var states = new HashSet<long>();
        var added = new List<long>();
        foreach (int v in nums)
        {
            added.Clear();
            added.Add(((long)(v + total) * 2 + 1) * P + Math.Min(v, over));
            foreach (long code in states)
            {
                long prod = code % P;
                long rest = code / P;
                long parity = rest & 1;
                long s = (rest >> 1) - total + (parity == 1 ? -v : v);
                long p = prod * v;
                if (p > limit) p = over;
                added.Add(((s + total) * 2 + (parity ^ 1)) * P + p);
            }
            foreach (long c in added) states.Add(c);
        }
        long best = -1;
        foreach (long code in states)
        {
            long prod = code % P;
            long s = ((code / P) >> 1) - total;
            if (s == k && prod <= limit && prod > best) best = prod;
        }
        return (int)best;
    }
}
