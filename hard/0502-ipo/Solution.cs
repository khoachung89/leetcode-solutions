public class Solution
{
    public int FindMaximizedCapital(int k, int w, int[] profits, int[] capital)
    {
        // Projects sorted by the capital they need; a max-heap holds the profits of
        // every project we can already afford.
        int n = profits.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => capital[i]).ToArray();
        var heap = new PriorityQueue<int, int>(); // min-heap on -profit acts as a max-heap
        int next = 0;
        for (int round = 0; round < k; round++)
        {
            while (next < n && capital[order[next]] <= w)
            {
                heap.Enqueue(profits[order[next]], -profits[order[next]]);
                next++;
            }
            if (heap.Count == 0) break; // nothing affordable, capital can no longer grow
            w += heap.Dequeue();
        }
        return w;
    }
}
