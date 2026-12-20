public class Solution
{
    public IList<IList<string>> MostPopularCreator(string[] creators, string[] ids, int[] views)
    {
        // A creator's total can reach 10^10, beyond int, so it is a long.
        var total = new Dictionary<string, long>();
        var best = new Dictionary<string, (int Views, string Id)>();
        for (int k = 0; k < creators.Length; k++)
        {
            string c = creators[k], i = ids[k];
            int v = views[k];
            total[c] = total.GetValueOrDefault(c) + v;
            if (!best.TryGetValue(c, out var cur) || v > cur.Views
                || (v == cur.Views && string.CompareOrdinal(i, cur.Id) < 0))
                best[c] = (v, i);
        }
        long top = total.Values.Max();
        var result = new List<IList<string>>();
        foreach (var kv in total)
            if (kv.Value == top) result.Add(new List<string> { kv.Key, best[kv.Key].Id });
        return result;
    }
}
