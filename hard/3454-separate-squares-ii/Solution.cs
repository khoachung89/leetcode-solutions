public class Solution
{
    private long[] xs;
    private int[] cover;
    private long[] length; // covered width inside each node

    public double SeparateSquares(int[][] squares)
    {
        xs = squares.SelectMany(s => new[] { (long)s[0], (long)s[0] + s[2] }).Distinct().OrderBy(v => v).ToArray();
        var index = new Dictionary<long, int>();
        for (int i = 0; i < xs.Length; i++) index[xs[i]] = i;
        int m = xs.Length - 1; // number of elementary x-intervals
        cover = new int[4 * m];
        length = new long[4 * m];

        var events = new List<(long y, int delta, int a, int b)>();
        foreach (var s in squares)
        {
            int a = index[s[0]], b = index[(long)s[0] + s[2]];
            events.Add((s[1], 1, a, b));
            events.Add(((long)s[1] + s[2], -1, a, b));
        }
        events.Sort((p, q) => p.y != q.y ? p.y.CompareTo(q.y) : p.delta.CompareTo(q.delta));

        var strips = new List<(long bottom, long height, long width)>();
        double total = 0;
        long prevY = events[0].y;
        foreach (var (y, delta, a, b) in events)
        {
            if (y > prevY)
            {
                long width = length[1];
                strips.Add((prevY, y - prevY, width));
                total += (double)width * (y - prevY);
                prevY = y;
            }
            Update(1, 0, m, a, b, delta);
        }

        double half = total / 2;
        double acc = 0;
        foreach (var (bottom, height, width) in strips)
        {
            double area = (double)width * height;
            if (width > 0 && acc + area >= half) return bottom + (half - acc) / width;
            acc += area;
        }
        return prevY;
    }

    private void Update(int node, int lo, int hi, int a, int b, int delta)
    {
        if (b <= lo || hi <= a) return;
        if (a <= lo && hi <= b)
        {
            cover[node] += delta;
        }
        else
        {
            int mid = (lo + hi) / 2;
            Update(2 * node, lo, mid, a, b, delta);
            Update(2 * node + 1, mid, hi, a, b, delta);
        }
        if (cover[node] > 0) length[node] = xs[hi] - xs[lo];
        else if (hi - lo == 1) length[node] = 0;
        else length[node] = length[2 * node] + length[2 * node + 1];
    }
}
