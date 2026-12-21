public class Solution
{
    private readonly Dictionary<int, int> memo = new();
    private int y;

    public int MinimumOperationsToMakeEqual(int x, int y)
    {
        this.y = y;
        memo.Clear();
        return Go(x);
    }

    private int Go(int v)
    {
        if (v <= y) return y - v; // dividing would only move further away
        if (memo.TryGetValue(v, out int cached)) return cached;
        int best = v - y;
        foreach (int d in new[] { 5, 11 })
        {
            int r = v % d, q = v / d;
            // step down to a multiple of d, or up to the next one, then divide
            best = Math.Min(best, Math.Min(r + 1 + Go(q), d - r + 1 + Go(q + 1)));
        }
        memo[v] = best;
        return best;
    }
}
