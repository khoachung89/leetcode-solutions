public class Solution
{
    public long MaxTotal(int[] value, int[] limit)
    {
        var groups = new Dictionary<int, List<int>>();
        for (int i = 0; i < value.Length; i++)
        {
            if (!groups.TryGetValue(limit[i], out var list)) groups[limit[i]] = list = new List<int>();
            list.Add(value[i]);
        }
        long total = 0;
        foreach (var (lim, vs) in groups)
        {
            vs.Sort((a, b) => b.CompareTo(a));
            for (int i = 0; i < Math.Min(lim, vs.Count); i++) total += vs[i];
        }
        return total;
    }
}
