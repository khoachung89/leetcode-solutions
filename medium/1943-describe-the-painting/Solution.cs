public class Solution
{
    public IList<IList<long>> SplitPainting(int[][] segments)
    {
        // point -> change of the colour sum; every endpoint is a boundary
        var delta = new SortedDictionary<int, long>();
        foreach (var s in segments)
        {
            delta[s[0]] = delta.GetValueOrDefault(s[0]) + s[2];
            delta[s[1]] = delta.GetValueOrDefault(s[1]) - s[2];
        }
        var result = new List<IList<long>>();
        long prev = 0, total = 0;
        foreach (var (point, d) in delta)
        {
            if (total > 0) result.Add(new List<long> { prev, point, total });
            total += d;
            prev = point;
        }
        return result;
    }
}
