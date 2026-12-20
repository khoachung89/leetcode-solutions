public class Solution
{
    public long KSum(int[] nums, int k)
    {
        // The largest subsequence sum takes every positive number.
        long maxSum = 0;
        foreach (int x in nums) if (x > 0) maxSum += x;
        // Any other subsequence = maxSum minus a "loss" built from the |x| values.
        var costs = nums.Select(x => (long)Math.Abs((long)x)).ToArray();
        Array.Sort(costs);
        var heap = new PriorityQueue<(long loss, int i), long>();
        heap.Enqueue((costs[0], 0), costs[0]);
        long loss = 0; // the 1st smallest loss is 0
        for (int t = 0; t < k - 1; t++)
        {
            var (s, i) = heap.Dequeue();
            loss = s;
            if (i + 1 < costs.Length)
            {
                long a = s + costs[i + 1];            // also use i + 1
                long b = s - costs[i] + costs[i + 1]; // swap i for i + 1
                heap.Enqueue((a, i + 1), a);
                heap.Enqueue((b, i + 1), b);
            }
        }
        return maxSum - loss;
    }
}
