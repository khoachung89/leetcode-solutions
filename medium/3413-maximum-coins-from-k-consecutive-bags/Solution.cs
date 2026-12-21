public class Solution
{
    // best window [l, l + k - 1] that starts at the left end of some segment
    private static long BestFromLeftEnds(long[][] segs, long k)
    {
        Array.Sort(segs, (a, b) => a[0].CompareTo(b[0]));
        int n = segs.Length;
        long ans = 0, cur = 0; // cur: coins of the whole segments i..j-1
        int j = 0;
        for (int i = 0; i < n; i++)
        {
            long l = segs[i][0], r = segs[i][1], c = segs[i][2];
            long end = l + k - 1;
            if (j < i)
            {
                j = i;
                cur = 0;
            }
            while (j < n && segs[j][1] <= end)
            {
                cur += (segs[j][1] - segs[j][0] + 1) * segs[j][2];
                j++;
            }
            long part = j < n && segs[j][0] <= end ? (end - segs[j][0] + 1) * segs[j][2] : 0;
            ans = Math.Max(ans, cur + part);
            if (j > i) cur -= (r - l + 1) * c; // segment i leaves the window
        }
        return ans;
    }

    public long MaximumCoins(int[][] coins, int k)
    {
        // an optimal window can be slid until it starts at a segment's left end or ends at
        // a segment's right end; mirror the line to handle the second case the same way
        var direct = coins.Select(s => new long[] { s[0], s[1], s[2] }).ToArray();
        var mirrored = coins.Select(s => new long[] { -(long)s[1], -(long)s[0], s[2] }).ToArray();
        return Math.Max(BestFromLeftEnds(direct, k), BestFromLeftEnds(mirrored, k));
    }
}
