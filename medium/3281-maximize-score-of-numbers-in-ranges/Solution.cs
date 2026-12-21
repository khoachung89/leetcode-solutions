public class Solution
{
    public int MaxPossibleScore(int[] start, int d)
    {
        var a = (int[])start.Clone();
        Array.Sort(a);
        int n = a.Length;

        bool Feasible(long gap)
        {
            // place each pick as low as possible while keeping at least `gap` from the previous one
            long cur = a[0];
            for (int i = 1; i < n; i++)
            {
                cur = Math.Max(cur + gap, a[i]);
                if (cur > (long)a[i] + d) return false;
            }
            return true;
        }

        long lo = 0, hi = ((long)a[n - 1] + d - a[0]) / (n - 1);
        while (lo < hi)
        {
            long mid = (lo + hi + 1) / 2;
            if (Feasible(mid)) lo = mid;
            else hi = mid - 1;
        }
        return (int)lo;
    }
}
