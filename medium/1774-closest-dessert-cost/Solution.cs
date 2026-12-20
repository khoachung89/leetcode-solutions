public class Solution
{
    private int[] tops = Array.Empty<int>();
    private int target;
    private int best;

    public int ClosestCost(int[] baseCosts, int[] toppingCosts, int target)
    {
        tops = toppingCosts;
        this.target = target;
        best = baseCosts[0];
        foreach (int b in baseCosts) Dfs(0, b);
        return best;
    }

    private bool Better(int c, int b)
    {
        int dc = Math.Abs(c - target), db = Math.Abs(b - target);
        return dc < db || (dc == db && c < b);
    }

    private void Dfs(int i, int cur)
    {
        if (Better(cur, best)) best = cur;
        // Adding toppings only raises the cost, so once we reach the target we can stop.
        if (i == tops.Length || cur >= target) return;
        for (int k = 0; k < 3; k++) Dfs(i + 1, cur + k * tops[i]);
    }
}
