public class Solution
{
    // Cell states: 0 empty, 1 introvert, 2 extrovert.
    private static readonly int[] Base = { 0, 120, 40 };
    // Pair[a, b]: total change for both people when a and b are neighbours.
    private static readonly int[,] Pair = { { 0, 0, 0 }, { 0, -60, -10 }, { 0, -10, 40 } };

    private int n, cells, top, full, iDim, eDim;
    private int[] memo = Array.Empty<int>();

    public int GetMaxGridHappiness(int m, int n, int introvertsCount, int extrovertsCount)
    {
        this.n = n;
        cells = m * n;
        top = 1;
        for (int i = 1; i < n; i++) top *= 3;
        full = top * 3;
        iDim = introvertsCount + 1;
        eDim = extrovertsCount + 1;
        memo = new int[cells * full * iDim * eDim];
        Array.Fill(memo, -1);
        return Dfs(0, 0, introvertsCount, extrovertsCount);
    }

    // mask holds the last n cells in base 3; the oldest digit is the cell above.
    private int Dfs(int pos, int mask, int ic, int ec)
    {
        if (pos == cells || (ic == 0 && ec == 0)) return 0;
        int key = ((pos * full + mask) * iDim + ic) * eDim + ec;
        if (memo[key] != -1) return memo[key];
        int up = mask / top;
        int left = pos % n != 0 ? mask % 3 : 0;
        int best = Dfs(pos + 1, (mask * 3) % full, ic, ec); // leave empty
        if (ic > 0)
        {
            int gain = Base[1] + Pair[1, up] + Pair[1, left];
            best = Math.Max(best, gain + Dfs(pos + 1, (mask * 3 + 1) % full, ic - 1, ec));
        }
        if (ec > 0)
        {
            int gain = Base[2] + Pair[2, up] + Pair[2, left];
            best = Math.Max(best, gain + Dfs(pos + 1, (mask * 3 + 2) % full, ic, ec - 1));
        }
        memo[key] = best;
        return best;
    }
}
