public class Solution
{
    private readonly int[][] rects;
    private readonly long[] prefix; // prefix[i] = integer points in rects[0..i] (a weight by count, not area)

    public Solution(int[][] rects)
    {
        this.rects = rects;
        prefix = new long[rects.Length];
        long total = 0;
        for (int i = 0; i < rects.Length; i++)
        {
            var r = rects[i];
            total += (long)(r[2] - r[0] + 1) * (r[3] - r[1] + 1);
            prefix[i] = total;
        }
    }

    public int[] Pick()
    {
        long k = Random.Shared.NextInt64(prefix[^1]); // one ticket per integer point, 0-based
        // Binary search: first rectangle whose running count passes k.
        int lo = 0, hi = prefix.Length - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (prefix[mid] > k) hi = mid;
            else lo = mid + 1;
        }
        var r = rects[lo];
        long offset = k - (lo > 0 ? prefix[lo - 1] : 0); // the ticket's rank inside that rectangle
        long width = r[2] - r[0] + 1;
        return new[] { (int)(r[0] + offset % width), (int)(r[1] + offset / width) };
    }
}
