public class Solution
{
    public int MaxDistance(int[] colors)
    {
        int n = colors.Length, best = 0;
        // One end of an optimal pair is always house 0 or house n - 1.
        for (int i = 0; i < n; i++)
        {
            if (colors[i] != colors[n - 1]) best = Math.Max(best, n - 1 - i);
            if (colors[i] != colors[0]) best = Math.Max(best, i);
        }
        return best;
    }
}
