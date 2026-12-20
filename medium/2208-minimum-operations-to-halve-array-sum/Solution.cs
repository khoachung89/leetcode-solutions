public class Solution
{
    public int HalveArray(int[] nums)
    {
        // PriorityQueue is a min-heap, so use the negated value as the priority.
        var pq = new PriorityQueue<double, double>();
        double total = 0;
        foreach (int x in nums)
        {
            pq.Enqueue(x, -x);
            total += x;
        }
        double target = total / 2, removed = 0;
        int ops = 0;
        while (removed < target)
        {
            double half = pq.Dequeue() / 2; // always halve the largest number
            removed += half;
            pq.Enqueue(half, -half);
            ops++;
        }
        return ops;
    }
}
