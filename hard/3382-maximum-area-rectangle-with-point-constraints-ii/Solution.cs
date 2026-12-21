public class Solution
{
    public long MaxRectangleArea(int[] xCoord, int[] yCoord)
    {
        int n = xCoord.Length;
        int[] ys = yCoord.Distinct().OrderBy(y => y).ToArray();
        int m = ys.Length;
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < m; i++) rank[ys[i]] = i + 1;
        var tree = new int[m + 1];

        void Add(int i)
        {
            for (; i <= m; i += i & -i) tree[i]++;
        }

        int Prefix(int i)
        {
            int s = 0;
            for (; i > 0; i -= i & -i) s += tree[i];
            return s;
        }

        var idx = Enumerable.Range(0, n).ToArray();
        Array.Sort(idx, (a, b) => xCoord[a] != xCoord[b] ? xCoord[a].CompareTo(xCoord[b]) : yCoord[a].CompareTo(yCoord[b]));
        var last = new Dictionary<long, (int x, int cnt)>(); // rank pair -> column and count in [y1, y2]
        long best = -1;
        int iStart = 0;
        while (iStart < n)
        {
            int j = iStart;
            int x = xCoord[idx[iStart]];
            while (j < n && xCoord[idx[j]] == x)
            {
                Add(rank[yCoord[idx[j]]]);
                j++;
            }
            for (int t = iStart; t < j - 1; t++)
            {
                int y1 = yCoord[idx[t]], y2 = yCoord[idx[t + 1]];
                int r1 = rank[y1], r2 = rank[y2];
                int cnt = Prefix(r2) - Prefix(r1 - 1);
                long key = (long)r1 * (m + 1) + r2;
                if (last.TryGetValue(key, out var prev) && cnt - prev.cnt == 2)
                    best = Math.Max(best, (long)(x - prev.x) * (y2 - y1));
                last[key] = (x, cnt);
            }
            iStart = j;
        }
        return best;
    }
}
