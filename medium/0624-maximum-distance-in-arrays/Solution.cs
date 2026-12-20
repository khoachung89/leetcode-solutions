public class Solution
{
    public int MaxDistance(IList<IList<int>> arrays)
    {
        int lo = arrays[0][0];
        int hi = arrays[0][arrays[0].Count - 1]; // min and max over the arrays seen so far
        int best = 0;
        for (int i = 1; i < arrays.Count; i++)
        {
            int first = arrays[i][0];
            int last = arrays[i][arrays[i].Count - 1];
            // Pair this array only with earlier arrays, so the two ends never come from the same one.
            best = Math.Max(best, Math.Max(last - lo, hi - first));
            lo = Math.Min(lo, first);
            hi = Math.Max(hi, last);
        }
        return best;
    }
}
