public class Solution
{
    public int[] LeftmostBuildingQueries(int[] heights, int[][] queries)
    {
        int n = heights.Length;
        var ans = new int[queries.Length];
        var pending = new List<(int need, int qi)>[n]; // b -> (needed height, query index)
        for (int i = 0; i < n; i++) pending[i] = new List<(int, int)>();
        for (int qi = 0; qi < queries.Length; qi++)
        {
            int a = Math.Min(queries[qi][0], queries[qi][1]);
            int b = Math.Max(queries[qi][0], queries[qi][1]);
            if (a == b || heights[a] < heights[b]) ans[qi] = b; // Alice walks to Bob's building
            else pending[b].Add((heights[a], qi)); // need the first j > b taller than heights[a]
        }
        // Monotonic stack: stack[0] is the farthest index, heights strictly decrease toward the end.
        var stack = new List<int>();
        for (int i = n - 1; i >= 0; i--)
        {
            foreach (var (need, qi) in pending[i])
            {
                // Indexes taller than `need` form a prefix of the stack; take its last one.
                int lo = 0, hi = stack.Count - 1, found = -1;
                while (lo <= hi)
                {
                    int mid = (lo + hi) >> 1;
                    if (heights[stack[mid]] > need)
                    {
                        found = stack[mid];
                        lo = mid + 1;
                    }
                    else
                    {
                        hi = mid - 1;
                    }
                }
                ans[qi] = found;
            }
            while (stack.Count > 0 && heights[stack[stack.Count - 1]] <= heights[i]) stack.RemoveAt(stack.Count - 1);
            stack.Add(i);
        }
        return ans;
    }
}
