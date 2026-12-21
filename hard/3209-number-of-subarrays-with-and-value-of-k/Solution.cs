public class Solution
{
    public long CountSubarrays(int[] nums, int k)
    {
        // vals[j], cnts[j]: AND value and how many subarrays ending at the current index have it.
        // Each extension can only clear bits, so there are at most ~31 distinct values.
        var vals = new List<int>();
        var cnts = new List<long>();
        long total = 0;
        foreach (int x in nums)
        {
            var nv = new List<int>();
            var nc = new List<long>();
            for (int j = 0; j < vals.Count; j++)
            {
                int w = vals[j] & x;
                if (nv.Count > 0 && nv[^1] == w) nc[^1] += cnts[j];
                else
                {
                    nv.Add(w);
                    nc.Add(cnts[j]);
                }
            }
            if (nv.Count > 0 && nv[^1] == x) nc[^1] += 1; // the one-element subarray [x]
            else
            {
                nv.Add(x);
                nc.Add(1);
            }
            vals = nv;
            cnts = nc;
            for (int j = 0; j < vals.Count; j++) if (vals[j] == k) total += cnts[j];
        }
        return total;
    }
}
