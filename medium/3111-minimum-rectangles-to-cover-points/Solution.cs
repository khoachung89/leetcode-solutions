public class Solution
{
    public int MinRectanglesToCoverPoints(int[][] points, int w)
    {
        var xs = new int[points.Length];
        for (int i = 0; i < points.Length; i++) xs[i] = points[i][0];
        Array.Sort(xs);
        int count = 0;
        long reach = -1; // right edge of the last rectangle placed
        foreach (int x in xs)
        {
            if (x > reach)
            {
                count++;
                reach = (long)x + w;
            }
        }
        return count;
    }
}
