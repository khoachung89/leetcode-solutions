public class Solution
{
    public int MaxAbsValExpr(int[] arr1, int[] arr2)
    {
        int best = 0;
        int[][] signs = { new[] { 1, 1 }, new[] { 1, -1 }, new[] { -1, 1 }, new[] { -1, -1 } };
        foreach (var s in signs)
        {
            int hi = int.MinValue, lo = int.MaxValue;
            for (int i = 0; i < arr1.Length; i++)
            {
                int v = s[0] * arr1[i] + s[1] * arr2[i] + i;
                hi = Math.Max(hi, v);
                lo = Math.Min(lo, v);
            }
            best = Math.Max(best, hi - lo);
        }
        return best;
    }
}
