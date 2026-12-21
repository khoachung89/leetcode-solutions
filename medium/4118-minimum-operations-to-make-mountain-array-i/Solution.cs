public class Solution
{
    private const int INF = 1 << 29;
    private int V;

    // Given best[v] = cheapest cost of the neighbouring part with its value below v,
    // build the same table one element further: min over u < v of |a - u| + best[u].
    private int[] Step(int a, int[] best)
    {
        var output = new int[V + 1];
        output[0] = INF;
        output[1] = INF;
        int run = INF;
        for (int v = 2; v <= V; v++)
        {
            run = Math.Min(run, Math.Abs(a - (v - 1)) + best[v - 1]);
            output[v] = run;
        }
        return output;
    }

    public int MinOperations(int[] nums)
    {
        int n = nums.Length;
        if (n < 3) return -1;
        V = nums.Max() + n; // some optimal mountain uses only values 1..V
        var start = new int[V + 1];
        start[0] = INF;
        var right = new int[n][];
        var below = start;
        for (int i = n - 1; i >= 1; i--)
        {
            below = Step(nums[i], below);
            right[i] = below;
        }
        int ans = INF;
        below = start;
        for (int p = 0; p < n - 1; p++)
        {
            if (p >= 1)
            {
                var r = right[p + 1];
                for (int v = 1; v <= V; v++)
                {
                    int c = below[v] + Math.Abs(nums[p] - v) + r[v];
                    if (c < ans) ans = c;
                }
            }
            below = Step(nums[p], below);
        }
        return ans;
    }
}
