public class Solution
{
    public int MinimumK(int[] nums)
    {
        bool Ok(int k)
        {
            long ops = 0;
            foreach (int x in nums) ops += (x + k - 1) / k; // ceil(x / k)
            return ops <= (long)k * k;
        }

        // ops(k) shrinks and k*k grows as k grows, so Ok() is monotone
        int lo = 1, hi = 100000;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (Ok(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
