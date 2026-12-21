public class Solution
{
    private const long INF = long.MaxValue / 4;

    public long MinPartitionScore(int[] nums, int k)
    {
        int n = nums.Length;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];

        long Cost(int p, int i) // value of the piece nums[p..i-1]
        {
            long s = pre[i] - pre[p];
            return s * (s + 1) / 2;
        }

        var prev = new long[n + 1]; // best score of nums[0..i-1] in j - 1 pieces
        prev[0] = INF;
        for (int i = 1; i <= n; i++) prev[i] = Cost(0, i);

        for (int j = 2; j <= k; j++)
        {
            var cur = new long[n + 1];
            Array.Fill(cur, INF);

            // Divide and conquer: the best split point never moves left as i grows.
            void Solve(int lo, int hi, int optlo, int opthi)
            {
                if (lo > hi) return;
                int mid = (lo + hi) / 2;
                long best = INF;
                int arg = optlo;
                int top = Math.Min(mid - 1, opthi);
                for (int p = optlo; p <= top; p++)
                {
                    long v = prev[p] + Cost(p, mid);
                    if (v < best)
                    {
                        best = v;
                        arg = p;
                    }
                }
                cur[mid] = best;
                Solve(lo, mid - 1, optlo, arg);
                Solve(mid + 1, hi, arg, opthi);
            }

            Solve(j, n, j - 1, n - 1);
            prev = cur;
        }
        return prev[n];
    }
}
