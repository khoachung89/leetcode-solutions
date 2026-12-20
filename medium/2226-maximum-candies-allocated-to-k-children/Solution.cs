public class Solution
{
    public int MaximumCandies(int[] candies, long k)
    {
        // How many children can get a pile of `size` candies?
        bool Enough(int size)
        {
            long count = 0;
            foreach (int c in candies)
            {
                count += c / size;
                if (count >= k) return true;
            }
            return false;
        }

        int lo = 0, hi = candies.Max(); // answer lies in [lo, hi]; 0 is always feasible
        while (lo < hi)
        {
            int mid = lo + (hi - lo + 1) / 2; // round up so the loop always shrinks
            if (Enough(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
