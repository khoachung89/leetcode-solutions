public class Solution
{
    public long SubArrayRanges(int[] nums)
    {
        // sum of ranges = (sum of every subarray's max) - (sum of every subarray's min)
        return SumOfExtremes(nums, true) - SumOfExtremes(nums, false);
    }

    private static long SumOfExtremes(int[] nums, bool useMax)
    {
        int n = nums.Length;
        long total = 0;
        var stack = new Stack<int>(); // indices; values monotonic (decreasing for max, increasing for min)
        // sweep with a sentinel index n that pops everything at the end
        for (int i = 0; i <= n; i++)
        {
            while (stack.Count > 0 &&
                   (i == n || (useMax ? nums[stack.Peek()] <= nums[i] : nums[stack.Peek()] >= nums[i])))
            {
                int j = stack.Pop();
                int left = stack.Count > 0 ? stack.Peek() : -1;
                // nums[j] is the extreme of every subarray starting in (left, j] and ending in [j, i)
                total += (long)nums[j] * (j - left) * (i - j);
            }
            stack.Push(i);
        }
        return total;
    }
}
