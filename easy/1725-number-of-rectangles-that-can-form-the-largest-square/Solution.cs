public class Solution
{
    public int CountGoodRectangles(int[][] rectangles)
    {
        int best = 0, count = 0;
        foreach (var rect in rectangles)
        {
            int side = Math.Min(rect[0], rect[1]); // largest square this rectangle can give
            if (side > best)
            {
                best = side;
                count = 1;
            }
            else if (side == best)
            {
                count++;
            }
        }
        return count;
    }
}
