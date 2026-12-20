public class Solution
{
    public int MaxWidthOfVerticalArea(int[][] points)
    {
        var xs = points.Select(p => p[0]).ToArray(); // y never matters
        Array.Sort(xs);
        int best = 0;
        for (int i = 1; i < xs.Length; i++) best = Math.Max(best, xs[i] - xs[i - 1]);
        return best;
    }
}
