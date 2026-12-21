public class Solution
{
    public double SeparateSquares(int[][] squares)
    {
        var events = new List<(long Y, long Dw)>(); // change in the total width of squares the line crosses
        long total = 0;
        foreach (var sq in squares)
        {
            long y = sq[1], l = sq[2];
            events.Add((y, l));
            events.Add((y + l, -l));
            total += l * l;
        }
        events.Sort((a, b) => a.Y.CompareTo(b.Y));
        long area = 0, width = 0, prev = events[0].Y;
        foreach (var (y, dw) in events)
        {
            long gained = width * (y - prev);
            if (width > 0 && 2 * (area + gained) >= total)
                return prev + (double)(total - 2 * area) / (2 * width);
            area += gained;
            width += dw;
            prev = y;
        }
        return prev;
    }
}
