public class Solution
{
    public int MaximumGap(int[] nums)
    {
        int n = nums.Length;
        if (n < 2) return 0;
        int lo = nums.Min(), hi = nums.Max();
        if (lo == hi) return 0;
        // Buckets of width <= the smallest possible maximum gap: the answer spans buckets.
        int size = Math.Max(1, (hi - lo) / (n - 1));
        int count = (hi - lo) / size + 1;
        var bmin = new int[count];
        var bmax = new int[count];
        var used = new bool[count];
        foreach (int x in nums)
        {
            int b = (x - lo) / size;
            if (!used[b]) { used[b] = true; bmin[b] = x; bmax[b] = x; }
            else { bmin[b] = Math.Min(bmin[b], x); bmax[b] = Math.Max(bmax[b], x); }
        }
        int best = 0, prev = lo; // prev: largest value seen in earlier buckets
        for (int b = 0; b < count; b++)
        {
            if (!used[b]) continue;
            best = Math.Max(best, bmin[b] - prev);
            prev = bmax[b];
        }
        return best;
    }
}
