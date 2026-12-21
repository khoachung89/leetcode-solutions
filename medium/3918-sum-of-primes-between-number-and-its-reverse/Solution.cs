public class Solution
{
    public int SumOfPrimesInRange(int n)
    {
        int r = 0;
        for (int t = n; t > 0; t /= 10) r = r * 10 + t % 10;
        int lo = Math.Min(n, r), hi = Math.Max(n, r);
        var composite = new bool[hi + 1];
        for (int p = 2; p * p <= hi; p++)
        {
            if (composite[p]) continue;
            for (int q = p * p; q <= hi; q += p) composite[q] = true;
        }
        int sum = 0;
        for (int v = Math.Max(lo, 2); v <= hi; v++)
            if (!composite[v]) sum += v;
        return sum;
    }
}
