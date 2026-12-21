public class Solution
{
    public bool CheckEqualPartitions(int[] nums, long target)
    {
        int n = nums.Length;
        int full = (1 << n) - 1;
        bool ProductIsTarget(int mask)
        {
            long p = 1; // p <= target <= 1e15 before each multiply, so p * 100 fits in a long
            for (int i = 0; i < n; i++)
            {
                if (((mask >> i) & 1) == 0) continue;
                p *= nums[i];
                if (p > target) return false; // stop early, the product only grows
            }
            return p == target;
        }
        for (int mask = 1; mask < full; mask++)
            if (ProductIsTarget(mask) && ProductIsTarget(full ^ mask)) return true;
        return false;
    }
}
