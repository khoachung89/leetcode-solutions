public class Solution
{
    public long[] MostFrequentIDs(int[] nums, int[] freq)
    {
        var count = new Dictionary<int, long>();
        // max-heap via negated priority; stale entries are skipped lazily
        var heap = new PriorityQueue<(long Count, int Id), long>();
        var ans = new long[nums.Length];
        for (int i = 0; i < nums.Length; i++)
        {
            count.TryGetValue(nums[i], out long c);
            c += freq[i];
            count[nums[i]] = c;
            heap.Enqueue((c, nums[i]), -c);
            while (heap.Count > 0)
            {
                var top = heap.Peek();
                if (top.Count == count[top.Id]) break;
                heap.Dequeue();
            }
            ans[i] = heap.Count > 0 ? heap.Peek().Count : 0;
        }
        return ans;
    }
}
