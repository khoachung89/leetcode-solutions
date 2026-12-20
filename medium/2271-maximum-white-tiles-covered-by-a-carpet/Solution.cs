public class Solution
{
    public int MaximumWhiteTiles(int[][] tiles, int carpetLen)
    {
        var t = tiles.OrderBy(x => x[0]).ToArray();
        int n = t.Length;
        long best = 0;
        long covered = 0; // tiles fully covered: t[i..j-1]
        int j = 0;
        for (int i = 0; i < n; i++)
        {
            // Lay the carpet starting at the left end of tile i.
            long last = (long)t[i][0] + carpetLen - 1;
            while (j < n && t[j][1] <= last)
            {
                covered += t[j][1] - t[j][0] + 1;
                j++;
            }
            long partial = j < n ? Math.Max(0, last - t[j][0] + 1) : 0;
            best = Math.Max(best, covered + partial);
            if (best >= carpetLen) return carpetLen;
            // Slide the start to the next tile: drop tile i from the window.
            if (j > i) covered -= t[i][1] - t[i][0] + 1;
            else j = i + 1;
        }
        return (int)best;
    }
}
