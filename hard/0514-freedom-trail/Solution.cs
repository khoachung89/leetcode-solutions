public class Solution
{
    public int FindRotateSteps(string ring, string key)
    {
        int n = ring.Length;
        var positions = new Dictionary<char, List<int>>();
        for (int i = 0; i < n; i++)
        {
            if (!positions.TryGetValue(ring[i], out var list)) positions[ring[i]] = list = new List<int>();
            list.Add(i);
        }

        // cost[k] = fewest rotations to have spelled the key so far with ring
        // position prev[k] at 12 o'clock. Before any letter, only position 0 is there.
        List<int> prev = new List<int> { 0 };
        int[] cost = { 0 };
        foreach (char ch in key)
        {
            var cur = positions[ch];
            var nextCost = new int[cur.Count];
            for (int t = 0; t < cur.Count; t++)
            {
                int best = int.MaxValue;
                for (int k = 0; k < prev.Count; k++)
                {
                    int d = Math.Abs(prev[k] - cur[t]);
                    best = Math.Min(best, cost[k] + Math.Min(d, n - d)); // turn the shorter way round
                }
                nextCost[t] = best;
            }
            prev = cur;
            cost = nextCost;
        }
        return cost.Min() + key.Length; // one button press per letter
    }
}
