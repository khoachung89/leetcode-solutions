public class Solution
{
    public int MaxCapacity(int[] costs, int[] capacity, int budget)
    {
        int n = costs.Length;
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => costs[a] != costs[b] ? costs[a].CompareTo(costs[b]) : capacity[a].CompareTo(capacity[b]));
        var prefixBest = new int[n];
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            int c = costs[order[i]], cap = capacity[order[i]];
            if (c >= budget) break;
            best = Math.Max(best, cap);
            int lo = 0, hi = i;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (costs[order[mid]] < budget - c) lo = mid + 1;
                else hi = mid;
            }
            if (lo > 0) best = Math.Max(best, cap + prefixBest[lo - 1]);
            prefixBest[i] = i > 0 ? Math.Max(prefixBest[i - 1], cap) : cap;
        }
        return best;
    }
}
