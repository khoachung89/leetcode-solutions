public class Solution
{
    public long MaxSum(int[] nums, int k)
    {
        int n = nums.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => nums[i]).ThenBy(i => i).ToArray();
        var rank = new int[n];
        for (int rk = 0; rk < n; rk++) rank[order[rk]] = rk;
        var G = new long[n + 1]; // prefix sums of values by rank
        for (int i = 0; i < n; i++) G[i + 1] = G[i] + nums[order[i]];
        int LOG = 1;
        while (LOG * 2 <= n) LOG *= 2;

        var bc = new int[n + 1];  // Fenwick tree over ranks: count inside the window
        var bs = new long[n + 1]; // Fenwick tree over ranks: sum inside the window

        int PrefixCount(int p) // inside ranks < p
        {
            int c = 0;
            for (; p > 0; p -= p & -p) c += bc[p];
            return c;
        }
        long SmallestInside(int t) // sum of the t smallest inside values
        {
            int pos = 0, c = 0; long s = 0;
            for (int step = LOG; step > 0; step >>= 1)
            {
                int nxt = pos + step;
                if (nxt <= n && c + bc[nxt] <= t) { pos = nxt; c += bc[nxt]; s += bs[nxt]; }
            }
            return s;
        }
        long SmallestOutside(int q) // sum of the q smallest outside values
        {
            int pos = 0, c = 0; long s = 0;
            for (int step = LOG; step > 0; step >>= 1)
            {
                int nxt = pos + step;
                if (nxt <= n && c + (step - bc[nxt]) <= q)
                {
                    pos = nxt; c += step - bc[nxt]; s += G[nxt] - G[nxt - step] - bs[nxt];
                }
            }
            return s;
        }

        long best = long.MinValue;
        for (int i = 0; i < n; i++)
        {
            Array.Clear(bc); Array.Clear(bs);
            long total = 0;
            for (int j = i; j < n; j++)
            {
                for (int p = rank[j] + 1; p <= n; p += p & -p) { bc[p]++; bs[p] += nums[j]; }
                total += nums[j];
                int L = j - i + 1;
                long gain = 0;
                if (k > 0 && L < n)
                {
                    int p0 = n - L;
                    int a0 = PrefixCount(p0);                          // inside ranks < p0
                    int b1 = (n - p0 - 1) - (L - PrefixCount(p0 + 1)); // outside ranks >= p0 + 1
                    int t = Math.Min(k, Math.Max(a0, b1));             // swaps that do not lose value
                    if (t > 0)
                    {
                        long largestOut = (G[n] - total) - SmallestOutside(n - L - t);
                        gain = largestOut - SmallestInside(t);
                    }
                }
                best = Math.Max(best, total + gain);
            }
        }
        return best;
    }
}
