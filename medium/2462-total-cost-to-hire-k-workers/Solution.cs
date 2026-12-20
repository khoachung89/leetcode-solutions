public class Solution
{
    public long TotalCost(int[] costs, int k, int candidates)
    {
        int n = costs.Length;
        // priority (cost, index): ties go to the smaller index
        var heap = new PriorityQueue<int, (int cost, int idx)>();
        int lo = 0, hi = n - 1; // next unseen index from the left / from the right
        for (int t = 0; t < candidates && lo <= hi; t++, lo++) heap.Enqueue(lo, (costs[lo], lo));
        for (int t = 0; t < candidates && lo <= hi; t++, hi--) heap.Enqueue(hi, (costs[hi], hi));
        long total = 0;
        for (int t = 0; t < k; t++)
        {
            int i = heap.Dequeue();
            total += costs[i];
            if (lo <= hi) // refill from the side the hired worker came from
            {
                if (i < lo) { heap.Enqueue(lo, (costs[lo], lo)); lo++; }
                else { heap.Enqueue(hi, (costs[hi], hi)); hi--; }
            }
        }
        return total;
    }
}
