public class Solution
{
    public bool IsRectangleCover(int[][] rectangles)
    {
        int minX = int.MaxValue, minY = int.MaxValue, maxX = int.MinValue, maxY = int.MinValue;
        long area = 0;
        var corners = new HashSet<(int, int)>(); // corners seen an odd number of times
        foreach (var r in rectangles)
        {
            int x1 = r[0], y1 = r[1], x2 = r[2], y2 = r[3];
            minX = Math.Min(minX, x1);
            minY = Math.Min(minY, y1);
            maxX = Math.Max(maxX, x2);
            maxY = Math.Max(maxY, y2);
            area += (long)(x2 - x1) * (y2 - y1);
            foreach (var p in new[] { (x1, y1), (x1, y2), (x2, y1), (x2, y2) })
            {
                if (!corners.Remove(p)) corners.Add(p);
            }
        }
        if (area != (long)(maxX - minX) * (maxY - minY)) return false;
        return corners.Count == 4
            && corners.Contains((minX, minY))
            && corners.Contains((minX, maxY))
            && corners.Contains((maxX, minY))
            && corners.Contains((maxX, maxY));
    }
}
