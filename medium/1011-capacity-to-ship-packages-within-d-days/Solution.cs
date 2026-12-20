public class Solution
{
    public int ShipWithinDays(int[] weights, int days)
    {
        int lo = weights.Max(), hi = weights.Sum();
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (DaysNeeded(weights, mid) <= days) hi = mid; // mid works; try smaller
            else lo = mid + 1;
        }
        return lo;
    }

    private static int DaysNeeded(int[] weights, int cap)
    {
        int used = 1, load = 0;
        foreach (int w in weights)
        {
            if (load + w > cap) // start a new day
            {
                used++;
                load = 0;
            }
            load += w;
        }
        return used;
    }
}
