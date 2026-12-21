public class Solution
{
    public int MaxProfit(int n, int[] present, int[] future, int[][] hierarchy, int budget)
    {
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        foreach (var h in hierarchy) children[h[0] - 1].Add(h[1] - 1);

        // Knapsack merge of two "best profit with spending at most c" tables.
        int[] Merge(int[] a, int[] b)
        {
            var res = new int[budget + 1];
            for (int c = 0; c <= budget; c++)
            {
                int best = 0;
                for (int x = 0; x <= c; x++) best = Math.Max(best, a[x] + b[c - x]);
                res[c] = best;
            }
            return res;
        }

        // Post-order without recursion.
        var order = new List<int>();
        var stack = new Stack<int>();
        stack.Push(0);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            order.Add(u);
            foreach (int v in children[u]) stack.Push(v);
        }
        // dp[u][p][c]: best profit in u's subtree with spending at most c,
        // where p = 1 means u's boss bought (u pays half).
        var dp = new int[n][][];
        for (int idx = order.Count - 1; idx >= 0; idx--)
        {
            int u = order[idx];
            var ifSkip = new int[budget + 1]; // children see a boss that did not buy
            var ifBuy = new int[budget + 1];  // children see a boss that bought
            foreach (int v in children[u])
            {
                ifSkip = Merge(ifSkip, dp[v][0]);
                ifBuy = Merge(ifBuy, dp[v][1]);
            }
            dp[u] = new int[2][];
            for (int p = 0; p < 2; p++)
            {
                int cost = p == 1 ? present[u] / 2 : present[u];
                int gain = future[u] - cost;
                var t = (int[])ifSkip.Clone();
                for (int c = cost; c <= budget; c++) t[c] = Math.Max(t[c], ifBuy[c - cost] + gain);
                dp[u][p] = t;
            }
        }
        return dp[0][0][budget];
    }
}
