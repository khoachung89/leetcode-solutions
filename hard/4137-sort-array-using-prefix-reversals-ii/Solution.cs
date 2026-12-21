public class Solution
{
    // Dijkstra over permutations; a state is the array packed 3 bits per element.
    public int SortArray(int[] nums, int[] pre, int[] cost)
    {
        int n = nums.Length;
        int Encode(int[] a)
        {
            int code = 0;
            for (int i = 0; i < n; i++) code |= a[i] << (3 * i);
            return code;
        }
        int[] sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int start = Encode(nums), goal = Encode(sorted);
        var dist = new Dictionary<int, long> { [start] = 0 };
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(start, 0);
        var arr = new int[n];
        while (pq.TryDequeue(out int state, out long d))
        {
            if (state == goal) return (int)d;
            if (d > dist[state]) continue;
            for (int k = 0; k < pre.Length; k++)
            {
                for (int i = 0; i < n; i++) arr[i] = (state >> (3 * i)) & 7;
                Array.Reverse(arr, 0, pre[k]);
                int next = Encode(arr);
                long nd = d + cost[k];
                if (!dist.TryGetValue(next, out long old) || nd < old)
                {
                    dist[next] = nd;
                    pq.Enqueue(next, nd);
                }
            }
        }
        return -1;
    }
}
