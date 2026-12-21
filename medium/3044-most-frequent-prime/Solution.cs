public class Solution
{
    public int MostFrequentPrime(int[][] mat)
    {
        static bool IsPrime(int v)
        {
            if (v % 2 == 0) return v == 2;
            for (int f = 3; f * f <= v; f += 2) if (v % f == 0) return false;
            return true;
        }
        int m = mat.Length, n = mat[0].Length;
        int[] di = { -1, -1, -1, 0, 0, 1, 1, 1 };
        int[] dj = { -1, 0, 1, -1, 1, -1, 0, 1 };
        var freq = new Dictionary<int, int>();
        var primeCache = new Dictionary<int, bool>();
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                for (int d = 0; d < 8; d++)
                {
                    int r = i + di[d], c = j + dj[d], v = mat[i][j];
                    while (r >= 0 && r < m && c >= 0 && c < n)
                    {
                        v = v * 10 + mat[r][c]; // each extension has at least 2 digits, so v > 10
                        if (!primeCache.TryGetValue(v, out bool p)) primeCache[v] = p = IsPrime(v);
                        if (p) freq[v] = freq.GetValueOrDefault(v) + 1;
                        r += di[d];
                        c += dj[d];
                    }
                }
            }
        }
        int best = -1, bestCount = 0;
        foreach (var (v, cnt) in freq)
        {
            if (cnt > bestCount || (cnt == bestCount && v > best))
            {
                best = v;
                bestCount = cnt;
            }
        }
        return best;
    }
}
