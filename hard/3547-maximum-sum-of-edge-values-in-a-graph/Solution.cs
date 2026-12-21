public class Solution
{
    public long MaxScore(int n, int[][] edges)
    {
        // The graph is connected with degrees <= 2: a path (n - 1 edges) or a cycle (n edges).
        // Best order: n in the middle, then n-1 and n-2 on its two sides, n-3 next to n-1, ...
        var left = new List<long>();
        var right = new List<long>();
        for (int v = n - 1; v >= 1; v--) ((n - 1 - v) % 2 == 0 ? right : left).Add(v);
        left.Reverse();
        var order = new List<long>(left) { n };
        order.AddRange(right);
        long score = 0;
        for (int i = 0; i + 1 < n; i++) score += order[i] * order[i + 1];
        if (edges.Length == n) score += order[0] * order[n - 1];
        return score;
    }
}
