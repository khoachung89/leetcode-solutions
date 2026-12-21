public class Solution
{
    public long MinCost(int[] nums)
    {
        int n = nums.Length;
        long best = long.MaxValue;
        int i = 0;
        while (i < n)
        {
            int j = i;
            while (j + 1 < n && nums[j + 1] == nums[i]) j++;
            int length = j - i + 1;
            // A single element at either end can never be the source of an operation.
            if (!(length == 1 && (i == 0 || i == n - 1)))
            {
                best = Math.Min(best, (long)nums[i] * (n - length));
            }
            i = j + 1;
        }
        return best;
    }
}
