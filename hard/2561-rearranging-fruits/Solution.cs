public class Solution
{
    public long MinCost(int[] basket1, int[] basket2)
    {
        var diff = new Dictionary<int, int>(); // value -> count in basket1 - count in basket2
        int cheapest = int.MaxValue;
        foreach (int v in basket1) { diff[v] = diff.GetValueOrDefault(v) + 1; cheapest = Math.Min(cheapest, v); }
        foreach (int v in basket2) { diff[v] = diff.GetValueOrDefault(v) - 1; cheapest = Math.Min(cheapest, v); }
        var moves = new List<int>(); // fruits that must change basket, from either side
        foreach (var (v, d) in diff)
        {
            if (d % 2 != 0) return -1; // an odd total of v can never be split evenly
            for (int t = 0; t < Math.Abs(d) / 2; t++) moves.Add(v);
        }
        moves.Sort();
        long cost = 0;
        for (int i = 0; i < moves.Count / 2; i++) cost += Math.Min((long)moves[i], 2L * cheapest);
        return cost;
    }
}
