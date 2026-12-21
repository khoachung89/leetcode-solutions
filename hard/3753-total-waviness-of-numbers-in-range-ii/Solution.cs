public class Solution
{
    private int[] digits;
    private long[,,] memoCnt, memoTot;
    private bool[,,] seen;

    public long TotalWaviness(long num1, long num2)
    {
        return Upto(num2) - Upto(num1 - 1);
    }

    // Total waviness of all numbers in 0..limit (digit DP).
    private long Upto(long limit)
    {
        if (limit < 100) return 0;
        digits = limit.ToString().Select(c => c - '0').ToArray();
        int n = digits.Length;
        memoCnt = new long[n, 11, 11];
        memoTot = new long[n, 11, 11];
        seen = new bool[n, 11, 11];
        return Go(0, 10, 10, true).tot;
    }

    // pp, p: the two previous digits (10 = not started yet).
    private (long cnt, long tot) Go(int pos, int pp, int p, bool tight)
    {
        if (pos == digits.Length) return (1, 0);
        if (!tight && seen[pos, pp, p]) return (memoCnt[pos, pp, p], memoTot[pos, pp, p]);
        long cnt = 0, tot = 0;
        int top = tight ? digits[pos] : 9;
        for (int d = 0; d <= top; d++)
        {
            bool nt = tight && d == top;
            long c, t;
            if (p == 10 && d == 0)
            {
                (c, t) = Go(pos + 1, 10, 10, nt); // still a leading zero
            }
            else
            {
                (c, t) = Go(pos + 1, p, d, nt);
                if (pp != 10 && ((p > pp && p > d) || (p < pp && p < d))) t += c;
            }
            cnt += c;
            tot += t;
        }
        if (!tight)
        {
            seen[pos, pp, p] = true;
            memoCnt[pos, pp, p] = cnt;
            memoTot[pos, pp, p] = tot;
        }
        return (cnt, tot);
    }
}
