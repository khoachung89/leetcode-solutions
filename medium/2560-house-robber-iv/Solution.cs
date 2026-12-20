public class Solution
{
    public int MinCapability(int[] nums, int k)
    {
        bool Can(int cap)
        {
            // Greedy: take every affordable house as early as possible, skipping its neighbour.
            int taken = 0;
            for (int i = 0; i < nums.Length; i++)
            {
                if (nums[i] <= cap)
                {
                    if (++taken >= k) return true;
                    i++;
                }
            }
            return false;
        }

        int lo = nums.Min(), hi = nums.Max();
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (Can(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
