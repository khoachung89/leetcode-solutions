public class Solution
{
    public int MaxPerformance(int n, int[] speed, int[] efficiency, int k)
    {
        const long Mod = 1_000_000_007;
        var order = Enumerable.Range(0, n).OrderByDescending(i => efficiency[i]).ToArray();
        var heap = new PriorityQueue<int, int>(); // min-heap of the chosen speeds
        long total = 0, best = 0; // the product fits in a long (at most 1e18)
        foreach (int i in order)
        {
            // efficiency[i] is the smallest efficiency among everyone considered so far.
            heap.Enqueue(speed[i], speed[i]);
            total += speed[i];
            if (heap.Count > k) total -= heap.Dequeue();
            best = Math.Max(best, total * efficiency[i]);
        }
        return (int)(best % Mod);
    }
}
