public class Solution
{
    public long CountConsistent(int[] nums)
    {
        var last = new Dictionary<int, int>();
        var vals = new List<int>();
        var starts = new List<int>();
        long total = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            int x = nums[r];
            last[x] = r;
            var nv = new List<int> { x };
            var ns = new List<int> { r };
            for (int g = 0; g < vals.Count; g++)
            {
                int v = vals[g] & x;
                if (v == nv[nv.Count - 1]) ns[ns.Count - 1] = starts[g];
                else { nv.Add(v); ns.Add(starts[g]); }
            }
            vals = nv; starts = ns;
            int hi = r;
            for (int g = 0; g < vals.Count; g++)
            {
                int lo = starts[g];
                int p = last.TryGetValue(vals[g], out int q) ? q : -1;
                int top = Math.Min(hi, p);
                if (top >= lo) total += top - lo + 1;
                hi = lo - 1;
            }
        }
        return total;
    }
}
