public class Solution
{
    public int NumberOfPairs(int[][] points)
    {
        // Left to right; on the same column, top to bottom.
        var pts = points.OrderBy(p => p[0]).ThenByDescending(p => p[1]).ToArray();
        int pairs = 0;
        for (int i = 0; i < pts.Length; i++)
        {
            int topY = pts[i][1];
            long highest = long.MinValue; // highest y taken so far below topY, to the right of i
            for (int j = i + 1; j < pts.Length; j++)
            {
                int y = pts[j][1];
                // j must not be above i, and must be above every earlier candidate,
                // otherwise that candidate would lie inside the rectangle.
                if (y <= topY && y > highest)
                {
                    pairs++;
                    highest = y;
                    if (y == topY) break; // nothing further can fit above this one
                }
            }
        }
        return pairs;
    }
}
