public class Solution
{
    public int[] PathExistenceQueries(int n, int[] nums, int maxDiff, int[][] queries)
    {
        var order = Enumerable.Range(0, n).OrderBy(i => nums[i]).ToArray();
        var pos = new int[n];
        for (int p = 0; p < n; p++) pos[order[p]] = p;
        var vals = order.Select(i => nums[i]).ToArray();

        // reach[p]: the farthest sorted position one edge from p can reach
        var reach = new int[n];
        int j = 0;
        for (int p = 0; p < n; p++)
        {
            if (j < p) j = p;
            while (j + 1 < n && vals[j + 1] - vals[p] <= maxDiff) j++;
            reach[p] = j;
        }

        int levels = 1;
        while ((1 << levels) <= n) levels++;
        var up = new int[levels][];
        up[0] = reach;
        for (int k = 1; k < levels; k++)
        {
            up[k] = new int[n];
            for (int p = 0; p < n; p++) up[k][p] = up[k - 1][up[k - 1][p]];
        }

        var answers = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int a = pos[queries[q][0]], b = pos[queries[q][1]];
            if (a == b) { answers[q] = 0; continue; }
            if (a > b) (a, b) = (b, a);
            // jump as far as possible while still short of b, then one final edge
            int steps = 0, cur = a;
            for (int k = levels - 1; k >= 0; k--)
            {
                if (up[k][cur] < b)
                {
                    cur = up[k][cur];
                    steps += 1 << k;
                }
            }
            answers[q] = reach[cur] >= b ? steps + 1 : -1;
        }
        return answers;
    }
}
