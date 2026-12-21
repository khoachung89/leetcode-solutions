public class Solution
{
    public IList<int> SolveQueries(int[] nums, int[] queries)
    {
        int n = nums.Length;
        var positions = new Dictionary<int, List<int>>();
        for (int i = 0; i < n; i++)
        {
            if (!positions.TryGetValue(nums[i], out var list))
            {
                list = new List<int>();
                positions[nums[i]] = list;
            }
            list.Add(i);
        }

        var best = new int[n];
        Array.Fill(best, -1);
        foreach (var idx in positions.Values)
        {
            int m = idx.Count;
            if (m == 1) continue;
            for (int p = 0; p < m; p++)
            {
                int i = idx[p];
                // the nearest equal values are the previous and next index in the group (wrapping around)
                foreach (int j in new[] { idx[(p - 1 + m) % m], idx[(p + 1) % m] })
                {
                    int d = Math.Abs(i - j);
                    d = Math.Min(d, n - d);
                    if (best[i] == -1 || d < best[i]) best[i] = d;
                }
            }
        }

        var result = new List<int>(queries.Length);
        foreach (int q in queries) result.Add(best[q]);
        return result;
    }
}
