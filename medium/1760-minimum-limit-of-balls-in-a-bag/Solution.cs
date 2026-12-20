public class Solution
{
    public int MinimumSize(int[] nums, int maxOperations)
    {
        int lo = 1, hi = nums.Max();
        while (lo < hi)
        {
            int cap = lo + (hi - lo) / 2;
            // splits needed so that every bag holds at most cap balls
            long ops = 0;
            foreach (int x in nums) ops += (x - 1) / cap;
            if (ops <= maxOperations) hi = cap;
            else lo = cap + 1;
        }
        return lo;
    }
}
