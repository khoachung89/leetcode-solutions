public class Solution
{
    public int NearestValidPoint(int x, int y, int[][] points)
    {
        int bestIdx = -1, bestDist = int.MaxValue;
        for (int i = 0; i < points.Length; i++)
        {
            int px = points[i][0], py = points[i][1];
            if (px == x || py == y)
            {
                int d = Math.Abs(px - x) + Math.Abs(py - y);
                if (d < bestDist) // strict: the earlier index wins ties
                {
                    bestIdx = i;
                    bestDist = d;
                }
            }
        }
        return bestIdx;
    }
}
