public class Solution
{
    public int MaxArea(int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        int big = Math.Max(m, n) + 1, size = Math.Min(m, n);
        // For each side s: extreme rows / columns of the bottom-right corners of all-ones
        // squares whose largest side is exactly s.
        var minR = Enumerable.Repeat(big, size + 2).ToArray();
        var maxR = Enumerable.Repeat(-1, size + 2).ToArray();
        var minC = Enumerable.Repeat(big, size + 2).ToArray();
        var maxC = Enumerable.Repeat(-1, size + 2).ToArray();
        var prev = new int[n + 1];
        for (int i = 0; i < m; i++)
        {
            var cur = new int[n + 1];
            for (int j = 0; j < n; j++)
            {
                if (mat[i][j] != 1) continue;
                int s = 1 + Math.Min(prev[j], Math.Min(prev[j + 1], cur[j]));
                cur[j + 1] = s;
                if (i < minR[s]) minR[s] = i;
                if (i > maxR[s]) maxR[s] = i;
                if (j < minC[s]) minC[s] = j;
                if (j > maxC[s]) maxC[s] = j;
            }
            prev = cur;
        }
        // A corner that fits side s fits every smaller side, so take suffix extremes. Two side-k
        // squares can be disjoint exactly when two corners are at least k apart in rows or columns.
        int loR = big, hiR = -1, loC = big, hiC = -1;
        for (int k = size; k >= 1; k--)
        {
            loR = Math.Min(loR, minR[k]);
            hiR = Math.Max(hiR, maxR[k]);
            loC = Math.Min(loC, minC[k]);
            hiC = Math.Max(hiC, maxC[k]);
            if (hiR >= 0 && (hiR - loR >= k || hiC - loC >= k)) return k * k;
        }
        return 0;
    }
}
