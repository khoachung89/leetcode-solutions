public class Solution
{
    public int FindCheapestPrice(int n, int[][] flights, int src, int dst, int k)
    {
        const int Inf = int.MaxValue;
        var cost = new int[n]; // cheapest price using at most `round` flights
        Array.Fill(cost, Inf);
        cost[src] = 0;
        for (int round = 0; round <= k; round++) // k stops = at most k + 1 flights
        {
            var nxt = (int[])cost.Clone(); // relax from the previous round only
            foreach (var f in flights)
            {
                int u = f[0], v = f[1], price = f[2];
                if (cost[u] != Inf && cost[u] + price < nxt[v]) nxt[v] = cost[u] + price;
            }
            cost = nxt;
        }
        return cost[dst] == Inf ? -1 : cost[dst];
    }
}
