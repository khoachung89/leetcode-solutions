public class Solution
{
    public double MincostToHireWorkers(int[] quality, int[] wage, int k)
    {
        // Process workers by increasing wage/quality ratio: the current worker sets the pay rate.
        int n = quality.Length;
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => ((double)wage[a] / quality[a]).CompareTo((double)wage[b] / quality[b]));
        var heap = new PriorityQueue<int, int>(); // max-heap of qualities via negated priority
        long total = 0;
        double best = double.MaxValue;
        foreach (int i in order)
        {
            heap.Enqueue(quality[i], -quality[i]);
            total += quality[i];
            if (heap.Count > k) total -= heap.Dequeue(); // drop the largest quality
            if (heap.Count == k) best = Math.Min(best, (double)total * wage[i] / quality[i]);
        }
        return best;
    }
}
