public class Solution
{
    private long[] diff = Array.Empty<long>();

    // one house at every distance a..b
    private void Add(int a, int b)
    {
        if (a <= b)
        {
            diff[a]++;
            diff[b + 1]--;
        }
    }

    public long[] CountOfPairs(int n, int x, int y)
    {
        if (x > y) (x, y) = (y, x);
        var result = new long[n];
        if (y - x <= 1)
        {
            // the extra road changes nothing: a plain line of houses
            for (int k = 1; k <= n; k++) result[k - 1] = 2L * (n - k);
            return result;
        }
        int cycle = y - x + 1;
        int arm1 = cycle / 2, arm2 = (cycle - 1) / 2;
        diff = new long[n + 2];
        for (int i = 1; i <= n; i++)
        {
            if (i < x)
            {
                int t = x - i;
                Add(1, i - 1);
                Add(1, t - 1);
                Add(t, t);
                Add(t + 1, t + arm1);
                Add(t + 1, t + arm2);
                Add(t + 2, t + 1 + n - y);
            }
            else if (i > y)
            {
                int t = i - y;
                Add(1, n - i);
                Add(1, t - 1);
                Add(t, t);
                Add(t + 1, t + arm1);
                Add(t + 1, t + arm2);
                Add(t + 2, t + x);
            }
            else
            {
                Add(1, arm1);
                Add(1, arm2);
                int dx = Math.Min(i - x, y - i + 1);
                int dy = Math.Min(y - i, i - x + 1);
                Add(dx + 1, dx + x - 1);
                Add(dy + 1, dy + n - y);
            }
        }
        long running = 0;
        for (int k = 1; k <= n; k++)
        {
            running += diff[k];
            result[k - 1] = running;
        }
        return result;
    }
}
