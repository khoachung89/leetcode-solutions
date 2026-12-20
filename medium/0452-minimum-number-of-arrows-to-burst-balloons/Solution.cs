public class Solution
{
    public int FindMinArrowShots(int[][] points)
    {
        // Greedy: shoot at the earliest end; it bursts every balloon that has started by then.
        // CompareTo instead of a[1] - b[1]: the subtraction overflows for values near the int limits.
        Array.Sort(points, (a, b) => a[1].CompareTo(b[1]));
        int arrows = 0;
        long arrowX = long.MinValue;
        foreach (var p in points)
        {
            if (p[0] > arrowX)
            {
                arrows++;
                arrowX = p[1]; // this balloon is not hit yet: a new arrow at its end
            }
        }
        return arrows;
    }
}
