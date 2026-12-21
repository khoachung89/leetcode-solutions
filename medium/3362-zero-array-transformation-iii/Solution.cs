public class Solution
{
    public int MaxRemoval(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        var qs = queries.OrderBy(q => q[0]).ToArray(); // by left end
        var diff = new int[n + 1];
        // max-heap of right ends of queries that have started
        var heap = new PriorityQueue<int, int>();
        int power = 0, kept = 0, k = 0;
        for (int i = 0; i < n; i++)
        {
            power += diff[i];
            while (k < qs.Length && qs[k][0] <= i)
            {
                heap.Enqueue(qs[k][1], -qs[k][1]);
                k++;
            }
            while (power < nums[i])
            {
                if (heap.Count == 0 || heap.Peek() < i) return -1; // nothing left that still covers i
                int r = heap.Dequeue(); // keep the one that reaches farthest
                power++;
                diff[r + 1]--;
                kept++;
            }
        }
        return qs.Length - kept;
    }
}
