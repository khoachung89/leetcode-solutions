public class Solution
{
    private const long Mod = 1_000_000_007;

    public int RectangleArea(int[][] rectangles)
    {
        var ys = rectangles.SelectMany(r => new[] { r[1], r[3] }).Distinct().OrderBy(y => y).ToArray();
        var index = new Dictionary<int, int>();
        for (int i = 0; i < ys.Length; i++) index[ys[i]] = i;
        // events: (x, +1 when a rectangle opens / -1 when it closes, y1, y2)
        var events = new List<(int x, int delta, int y1, int y2)>();
        foreach (var r in rectangles)
        {
            events.Add((r[0], 1, r[1], r[3]));
            events.Add((r[2], -1, r[1], r[3]));
        }
        events.Sort((a, b) => a.x.CompareTo(b.x));
        var cover = new int[ys.Length]; // open rectangles over the strip ys[i]..ys[i+1]
        long covered = 0; // total covered length on the sweep line
        long prevX = events.Count > 0 ? events[0].x : 0;
        long area = 0;
        foreach (var (x, delta, y1, y2) in events)
        {
            // covered and the width are both up to 1e9: the product (up to 1e18) still fits in a long
            area = (area + covered * (x - prevX) % Mod) % Mod;
            prevX = x;
            for (int i = index[y1]; i < index[y2]; i++) cover[i] += delta;
            covered = 0;
            for (int i = 0; i + 1 < ys.Length; i++) if (cover[i] > 0) covered += ys[i + 1] - ys[i];
        }
        return (int)area;
    }
}
