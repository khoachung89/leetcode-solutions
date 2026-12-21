public class Solution
{
    public long CountGoodIntegersOnPath(long l, long r, string directions)
    {
        // Cells of the 4 x 4 grid (row-major index) visited by the path.
        var onPath = new bool[16];
        onPath[0] = true;
        int row = 0, col = 0;
        foreach (char ch in directions)
        {
            if (ch == 'D') row++;
            else col++;
            onPath[row * 4 + col] = true;
        }
        return CountUpTo(r, onPath) - CountUpTo(l - 1, onPath);
    }

    // How many x in [0, limit] are good (limit >= 0).
    private static long CountUpTo(long limit, bool[] onPath)
    {
        string s = limit.ToString().PadLeft(16, '0');
        var free = new long[10]; // prefixes already below limit, by last path digit
        int tightLast = 0;
        bool tightOk = true;
        for (int pos = 0; pos < 16; pos++)
        {
            var next = new long[10];
            for (int last = 0; last < 10; last++)
            {
                long cnt = free[last];
                if (cnt == 0) continue;
                if (onPath[pos])
                {
                    for (int d = last; d < 10; d++) next[d] += cnt;
                }
                else
                {
                    next[last] += 10 * cnt;
                }
            }
            int digit = s[pos] - '0';
            if (tightOk)
            {
                for (int d = 0; d < digit; d++)
                {
                    if (!onPath[pos]) next[tightLast] += 1;
                    else if (d >= tightLast) next[d] += 1;
                }
                if (onPath[pos])
                {
                    if (digit >= tightLast) tightLast = digit;
                    else tightOk = false;
                }
            }
            free = next;
        }
        long total = tightOk ? 1 : 0;
        foreach (long c in free) total += c;
        return total;
    }
}
