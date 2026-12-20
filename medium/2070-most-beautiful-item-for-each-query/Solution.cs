public class Solution
{
    public int[] MaximumBeauty(int[][] items, int[] queries)
    {
        var sorted = items.OrderBy(it => it[0]).ToArray();
        int n = sorted.Length;
        var best = new int[n]; // best[i] = max beauty among the i + 1 cheapest items
        int running = 0;
        for (int i = 0; i < n; i++)
        {
            running = Math.Max(running, sorted[i][1]);
            best[i] = running;
        }
        var answer = new int[queries.Length];
        for (int j = 0; j < queries.Length; j++)
        {
            int q = queries[j];
            // count items with price <= q (first index whose price is > q)
            int lo = 0, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (sorted[mid][0] <= q) lo = mid + 1;
                else hi = mid;
            }
            answer[j] = lo > 0 ? best[lo - 1] : 0;
        }
        return answer;
    }
}
