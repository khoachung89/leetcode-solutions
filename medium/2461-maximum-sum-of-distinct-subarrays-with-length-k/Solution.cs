public class Solution
{
    public long MaximumSubarraySum(int[] nums, int k)
    {
        var count = new Dictionary<int, int>(); // value -> occurrences inside the window
        long window = 0, best = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            count.TryGetValue(x, out int cx);
            count[x] = cx + 1;
            window += x;
            if (i >= k) // drop the element that just left the window
            {
                int y = nums[i - k];
                window -= y;
                if (--count[y] == 0) count.Remove(y);
            }
            if (i >= k - 1 && count.Count == k) best = Math.Max(best, window); // k distinct values
        }
        return best;
    }
}
