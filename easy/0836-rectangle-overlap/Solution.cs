public class Solution
{
    public bool IsRectangleOverlap(int[] rec1, int[] rec2)
    {
        // The overlap is a rectangle of positive width and positive height.
        bool widthOk = Math.Min(rec1[2], rec2[2]) > Math.Max(rec1[0], rec2[0]);
        bool heightOk = Math.Min(rec1[3], rec2[3]) > Math.Max(rec1[1], rec2[1]);
        return widthOk && heightOk;
    }
}
