public class Solution
{
    public long MaxKelements(int[] nums, int k)
    {
        // max-heap: the priority is the negated value
        var heap = new PriorityQueue<int, int>();
        foreach (int x in nums) heap.Enqueue(x, -x);
        long score = 0;
        for (int t = 0; t < k; t++)
        {
            int x = heap.Dequeue();
            score += x;
            int next = (int)((x + 2L) / 3); // ceil(x / 3)
            heap.Enqueue(next, -next);
        }
        return score;
    }
}
