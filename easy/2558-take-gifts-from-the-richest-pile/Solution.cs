public class Solution
{
    public long PickGifts(int[] gifts, int k)
    {
        // PriorityQueue is a min-heap, so use the negated pile size as priority.
        var pq = new PriorityQueue<int, int>();
        foreach (int g in gifts) pq.Enqueue(g, -g);
        for (int s = 0; s < k; s++)
        {
            int top = pq.Peek();
            if (top <= 1) break;
            pq.Dequeue();
            int r = (int)Math.Sqrt(top);
            while ((long)r * r > top) r--;
            while ((long)(r + 1) * (r + 1) <= top) r++;
            pq.Enqueue(r, -r);
        }
        long sum = 0;
        while (pq.Count > 0) sum += pq.Dequeue();
        return sum;
    }
}
