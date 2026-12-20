public class Solution
{
    public int MaxArea(int h, int w, int[] horizontalCuts, int[] verticalCuts)
    {
        const long MOD = 1_000_000_007;
        long area = (long)WidestGap(h, horizontalCuts) * WidestGap(w, verticalCuts);
        return (int)(area % MOD);
    }

    private static int WidestGap(int length, int[] cuts)
    {
        var sorted = (int[])cuts.Clone();
        Array.Sort(sorted);
        int best = Math.Max(sorted[0], length - sorted[sorted.Length - 1]);
        for (int i = 1; i < sorted.Length; i++)
            best = Math.Max(best, sorted[i] - sorted[i - 1]);
        return best;
    }
}
