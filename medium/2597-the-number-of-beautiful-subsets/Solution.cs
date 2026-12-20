public class Solution
{
    public int BeautifulSubsets(int[] nums, int k)
    {
        var groups = nums
            .GroupBy(v => v)
            .Select(g => (Value: g.Key, Count: g.Count()))
            .GroupBy(p => p.Value % k);
        long total = 1;
        foreach (var group in groups)
        {
            long skip = 1, take = 0;
            int? prev = null;
            foreach (var (v, c) in group.OrderBy(p => p.Value))
            {
                long ways = (1L << c) - 1;
                long all = skip + take;
                take = prev.HasValue && v - prev.Value == k ? skip * ways : all * ways;
                skip = all;
                prev = v;
            }
            total *= skip + take;
        }
        return (int)(total - 1);
    }
}
