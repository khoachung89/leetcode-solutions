public class Solution
{
    public long MaxSum(IList<int> nums, int m, int k)
    {
        var count = new Dictionary<int, int>(); // value -> occurrences inside the window
        long window = 0, best = 0;
        for (int i = 0; i < nums.Count; i++)
        {
            int x = nums[i];
            count[x] = count.GetValueOrDefault(x) + 1;
            window += x;
            if (i >= k)
            {
                int y = nums[i - k];
                if (--count[y] == 0) count.Remove(y);
                window -= y;
            }
            if (i >= k - 1 && count.Count >= m) best = Math.Max(best, window);
        }
        return best;
    }
}
