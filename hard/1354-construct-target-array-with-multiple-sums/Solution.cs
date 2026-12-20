public class Solution
{
    public bool IsPossible(int[] target)
    {
        // Work backwards: the largest value was the last one written.
        if (target.Length == 1) return target[0] == 1;
        long total = 0;
        var heap = new PriorityQueue<long, long>(); // max-heap via negated priority
        foreach (int x in target)
        {
            total += x;
            heap.Enqueue(x, -(long)x);
        }
        while (true)
        {
            long x = heap.Dequeue();
            long rest = total - x; // sum of all the other values
            if (x == 1 || rest == 1) return true;
            if (x <= rest) return false;
            long prev = x % rest; // undo many steps at once
            if (prev == 0) return false;
            heap.Enqueue(prev, -prev);
            total = rest + prev;
        }
    }
}
