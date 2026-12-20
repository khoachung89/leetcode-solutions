public class Solution
{
    public int[] CountServers(int n, int[][] logs, int x, int[] queries)
    {
        var sorted = logs.OrderBy(e => e[1]).ToArray();
        var order = Enumerable.Range(0, queries.Length).OrderBy(i => queries[i]).ToArray();
        var cnt = new int[n + 1]; // requests per server inside the window
        int active = 0; // servers with at least one request in the window
        var ans = new int[queries.Length];
        int lo = 0, hi = 0;
        foreach (int qi in order)
        {
            int q = queries[qi];
            while (hi < sorted.Length && sorted[hi][1] <= q)
            {
                int s = sorted[hi][0];
                if (cnt[s] == 0) active++;
                cnt[s]++;
                hi++;
            }
            while (lo < hi && sorted[lo][1] < q - x)
            {
                int s = sorted[lo][0];
                cnt[s]--;
                if (cnt[s] == 0) active--;
                lo++;
            }
            ans[qi] = n - active;
        }
        return ans;
    }
}
