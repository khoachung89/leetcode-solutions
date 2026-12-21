public class Solution
{
    public long LargestSquareArea(int[][] bottomLeft, int[][] topRight)
    {
        int n = bottomLeft.Length;
        long best = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                // overlap width and height of the two rectangles
                long w = Math.Min(topRight[i][0], topRight[j][0]) - Math.Max(bottomLeft[i][0], bottomLeft[j][0]);
                long h = Math.Min(topRight[i][1], topRight[j][1]) - Math.Max(bottomLeft[i][1], bottomLeft[j][1]);
                best = Math.Max(best, Math.Min(w, h)); // negative when they do not overlap
            }
        }
        return best * best;
    }
}
