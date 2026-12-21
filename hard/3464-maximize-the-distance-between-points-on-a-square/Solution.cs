public class Solution
{
    public int MaxDistance(int side, int[][] points, int k)
    {
        long s = side, perimeter = 4L * side;
        // Unfold the boundary into a line: left, top, right, bottom side.
        var pos = points.Select(p =>
        {
            long x = p[0], y = p[1];
            if (x == 0) return y;
            if (y == s) return s + x;
            if (x == s) return 3 * s - y;
            return 4 * s - x;
        }).OrderBy(v => v).ToArray();
        int n = pos.Length;
        var nxt = new int[n];

        bool Feasible(long d)
        {
            int j = 0;
            for (int i = 0; i < n; i++)
            {
                while (j < n && pos[j] - pos[i] < d) j++;
                nxt[i] = j; // first point at least d further along
            }
            for (int start = 0; start < n; start++)
            {
                int cur = start;
                for (int step = 1; step < k; step++)
                {
                    cur = nxt[cur];
                    if (cur == n) return false; // later starts only move every pick further right
                }
                if (pos[start] + perimeter - pos[cur] >= d) return true;
            }
            return false;
        }

        long lo = 1, hi = side;
        while (lo < hi)
        {
            long mid = (lo + hi + 1) / 2;
            if (Feasible(mid)) lo = mid;
            else hi = mid - 1;
        }
        return (int)lo;
    }
}
