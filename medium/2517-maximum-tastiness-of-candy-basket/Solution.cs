public class Solution
{
    public int MaximumTastiness(int[] price, int k)
    {
        var p = (int[])price.Clone();
        Array.Sort(p);
        int lo = 0, hi = (p[p.Length - 1] - p[0]) / (k - 1);
        while (lo < hi)
        {
            int mid = lo + (hi - lo + 1) / 2;
            if (Can(p, k, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    // Greedily pick the cheapest candy, then the next one at least `gap` more expensive.
    private static bool Can(int[] p, int k, int gap)
    {
        int count = 1, last = p[0];
        for (int i = 1; i < p.Length; i++)
        {
            if (p[i] - last >= gap)
            {
                count++;
                last = p[i];
                if (count >= k) return true;
            }
        }
        return count >= k;
    }
}
