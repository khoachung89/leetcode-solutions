public class Solution
{
    public long MinimumDifference(int[] nums)
    {
        int n = nums.Length / 3;
        // left[k]: smallest sum of n values chosen from nums[0..k).
        var left = new long[2 * n + 1];
        var maxHeap = new PriorityQueue<int, int>(); // priority -x makes it a max-heap
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            maxHeap.Enqueue(nums[i], -nums[i]);
            total += nums[i];
        }
        left[n] = total;
        for (int k = n; k < 2 * n; k++)
        {
            int x = nums[k];
            if (x < maxHeap.Peek())
            {
                total += x - maxHeap.Dequeue();
                maxHeap.Enqueue(x, -x);
            }
            left[k + 1] = total;
        }

        // right[k]: largest sum of n values chosen from nums[k..).
        var right = new long[2 * n + 1];
        var minHeap = new PriorityQueue<int, int>();
        total = 0;
        for (int i = 2 * n; i < 3 * n; i++)
        {
            minHeap.Enqueue(nums[i], nums[i]);
            total += nums[i];
        }
        right[2 * n] = total;
        for (int k = 2 * n - 1; k >= n; k--)
        {
            int x = nums[k];
            if (x > minHeap.Peek())
            {
                total += x - minHeap.Dequeue();
                minHeap.Enqueue(x, x);
            }
            right[k] = total;
        }

        long best = long.MaxValue;
        for (int k = n; k <= 2 * n; k++) best = Math.Min(best, left[k] - right[k]);
        return best;
    }
}
