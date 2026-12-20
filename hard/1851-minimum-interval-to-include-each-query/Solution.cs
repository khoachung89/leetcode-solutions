public class Solution
{
    public int[] MinInterval(int[][] intervals, int[] queries)
    {
        var sorted = intervals.OrderBy(iv => iv[0]).ToArray(); // by left end
        var order = Enumerable.Range(0, queries.Length).OrderBy(q => queries[q]).ToArray();
        var ans = new int[queries.Length];
        Array.Fill(ans, -1);
        // element = right end, priority = size, for intervals that started at or before the query
        var heap = new PriorityQueue<int, int>();
        int i = 0;
        foreach (int q in order)
        {
            int x = queries[q];
            while (i < sorted.Length && sorted[i][0] <= x)
            {
                heap.Enqueue(sorted[i][1], sorted[i][1] - sorted[i][0] + 1);
                i++;
            }
            while (heap.Count > 0 && heap.Peek() < x) heap.Dequeue(); // ended before x: useless now and later
            if (heap.TryPeek(out _, out int size)) ans[q] = size;
        }
        return ans;
    }
}
