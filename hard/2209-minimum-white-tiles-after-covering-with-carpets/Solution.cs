public class Solution
{
    public int MinimumWhiteTiles(string floor, int numCarpets, int carpetLen)
    {
        int n = floor.Length;
        if ((long)numCarpets * carpetLen >= n) return 0;
        // prev[i]: fewest visible white tiles in floor[0..i) using j - 1 carpets.
        var prev = new int[n + 1];
        for (int i = 1; i <= n; i++) prev[i] = prev[i - 1] + (floor[i - 1] == '1' ? 1 : 0);
        for (int j = 0; j < numCarpets; j++)
        {
            var cur = new int[n + 1];
            for (int i = 1; i <= n; i++)
            {
                int skip = cur[i - 1] + (floor[i - 1] == '1' ? 1 : 0); // tile i-1 left uncovered
                int cover = prev[Math.Max(0, i - carpetLen)]; // a carpet ends at tile i-1
                cur[i] = Math.Min(skip, cover);
            }
            prev = cur;
        }
        return prev[n];
    }
}
