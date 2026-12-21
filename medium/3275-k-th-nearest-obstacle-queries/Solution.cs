public class Solution
{
    public int[] ResultsArray(int[][] queries, int k)
    {
        // max-heap (priority = -distance) holding the k smallest distances seen so far
        var heap = new PriorityQueue<int, int>();
        var result = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int d = Math.Abs(queries[i][0]) + Math.Abs(queries[i][1]);
            if (heap.Count < k) heap.Enqueue(d, -d);
            else if (d < heap.Peek()) heap.DequeueEnqueue(d, -d);
            result[i] = heap.Count == k ? heap.Peek() : -1;
        }
        return result;
    }
}
