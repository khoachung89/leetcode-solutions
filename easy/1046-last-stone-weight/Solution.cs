public class Solution
{
    public int LastStoneWeight(int[] stones)
    {
        // PriorityQueue is a min-heap, so use the negated weight as priority.
        var heap = new PriorityQueue<int, int>();
        foreach (int w in stones) heap.Enqueue(w, -w);
        while (heap.Count > 1)
        {
            int a = heap.Dequeue(); // heaviest
            int b = heap.Dequeue(); // second heaviest
            if (a != b) heap.Enqueue(a - b, -(a - b));
        }
        return heap.Count > 0 ? heap.Peek() : 0;
    }
}
