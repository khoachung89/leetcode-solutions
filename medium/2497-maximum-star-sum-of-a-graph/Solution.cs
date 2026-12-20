public class Solution
{
    public int MaxStarSum(int[] vals, int[][] edges, int k)
    {
        int n = vals.Length;
        var gains = new List<int>[n]; // positive neighbour values only
        for (int i = 0; i < n; i++) gains[i] = new List<int>();
        foreach (var e in edges)
        {
            if (vals[e[1]] > 0) gains[e[0]].Add(vals[e[1]]);
            if (vals[e[0]] > 0) gains[e[1]].Add(vals[e[0]]);
        }
        int best = int.MinValue;
        for (int c = 0; c < n; c++)
        {
            var g = gains[c];
            g.Sort((x, y) => y.CompareTo(x));
            int sum = vals[c];
            for (int i = 0; i < Math.Min(k, g.Count); i++) sum += g[i];
            best = Math.Max(best, sum);
        }
        return best;
    }
}
