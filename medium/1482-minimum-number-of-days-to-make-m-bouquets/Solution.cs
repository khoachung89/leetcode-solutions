public class Solution
{
    public int MinDays(int[] bloomDay, int m, int k)
    {
        if ((long)m * k > bloomDay.Length) return -1; // not enough flowers in the whole garden

        int BouquetsBy(int day)
        {
            int made = 0, run = 0;
            foreach (int b in bloomDay)
            {
                if (b <= day)
                {
                    if (++run == k) { made++; run = 0; } // k adjacent bloomed flowers make one bouquet
                }
                else run = 0;
            }
            return made;
        }

        int lo = bloomDay.Min(), hi = bloomDay.Max();
        while (lo < hi) // find the first day on which m bouquets are possible
        {
            int mid = lo + (hi - lo) / 2;
            if (BouquetsBy(mid) >= m) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
