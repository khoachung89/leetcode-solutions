public class Solution
{
    public long CountSubstrings(string s)
    {
        // cnt[d][r]: substrings ending at the current position whose value mod d is r
        var cnt = new long[10][];
        var tmp = new long[10][];
        for (int d = 0; d < 10; d++) { cnt[d] = new long[d]; tmp[d] = new long[d]; }
        long total = 0;
        foreach (char ch in s)
        {
            int x = ch - '0';
            for (int d = 1; d < 10; d++)
            {
                long[] old = cnt[d], row = tmp[d];
                Array.Clear(row);
                for (int r = 0; r < d; r++)
                    if (old[r] != 0) row[(r * 10 + x) % d] += old[r];
                row[x % d] += 1; // the one-digit substring
                cnt[d] = row;
                tmp[d] = old;
            }
            if (x != 0) total += cnt[x][0];
        }
        return total;
    }
}
