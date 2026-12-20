public class Solution
{
    public int CountLatticePoints(int[][] circles)
    {
        int minX = int.MaxValue, maxX = int.MinValue, minY = int.MaxValue, maxY = int.MinValue;
        foreach (var c in circles)
        {
            minX = Math.Min(minX, c[0] - c[2]); maxX = Math.Max(maxX, c[0] + c[2]);
            minY = Math.Min(minY, c[1] - c[2]); maxY = Math.Max(maxY, c[1] + c[2]);
        }
        int count = 0;
        for (int px = minX; px <= maxX; px++)
            for (int py = minY; py <= maxY; py++)
                foreach (var c in circles)
                {
                    int dx = px - c[0], dy = py - c[1];
                    if (dx * dx + dy * dy <= c[2] * c[2]) { count++; break; }
                }
        return count;
    }
}
