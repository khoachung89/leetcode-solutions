public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        var heap = new PriorityQueue<long, long>();
        foreach (int x in nums) heap.Enqueue(x, x);
        int ops = 0;
        while (heap.Peek() < k)
        {
            long x = heap.Dequeue();
            long y = heap.Dequeue();
            long z = x * 2 + y; // x <= y, so min*2 + max (may exceed int)
            heap.Enqueue(z, z);
            ops++;
        }
        return ops;
    }
}
