public class Solution
{
    public long MinimumCost(int[] nums, int k, int dist)
    {
        int n = nums.Length;
        int m = n - 1; // candidates are indexes 1..n-1
        int[] idx = Enumerable.Range(1, m).ToArray();
        Array.Sort(idx, (p, q) => nums[p] != nums[q] ? nums[p].CompareTo(nums[q]) : p.CompareTo(q));
        var rank = new int[n];
        for (int r = 0; r < m; r++) rank[idx[r]] = r + 1;
        // Fenwick trees over ranks: how many window values, and their sum
        var cnt = new int[m + 1];
        var tot = new long[m + 1];

        void Update(int i, int sign)
        {
            for (int r = rank[i]; r <= m; r += r & -r)
            {
                cnt[r] += sign;
                tot[r] += sign * (long)nums[i];
            }
        }

        int log = 1;
        while (log * 2 <= m) log *= 2;

        // sum of the t smallest values in the window (ranks are unique)
        long SmallestSum(int t)
        {
            int pos = 0;
            long acc = 0;
            for (int step = log; step > 0; step >>= 1)
            {
                if (pos + step <= m && cnt[pos + step] < t)
                {
                    pos += step;
                    t -= cnt[pos];
                    acc += tot[pos];
                }
            }
            return acc + nums[idx[pos]]; // the element of rank pos + 1
        }

        int need = k - 1;
        for (int i = 1; i <= Math.Min(dist + 1, m); i++) Update(i, 1);
        long best = SmallestSum(need);
        for (int start = 2; start + dist <= m; start++)
        {
            Update(start - 1, -1);
            Update(start + dist, 1);
            best = Math.Min(best, SmallestSum(need));
        }
        return nums[0] + best;
    }
}
