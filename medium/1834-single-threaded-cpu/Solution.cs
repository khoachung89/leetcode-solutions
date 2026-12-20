public class Solution
{
    public int[] GetOrder(int[][] tasks)
    {
        int n = tasks.Length;
        var byArrival = Enumerable.Range(0, n).ToArray();
        Array.Sort(byArrival, (x, y) => tasks[x][0].CompareTo(tasks[y][0]));
        // Priority (processing time, index): shortest first, then smallest index.
        var ready = new PriorityQueue<int, (int, int)>();
        var result = new int[n];
        long time = 0;
        int j = 0, k = 0;
        while (k < n)
        {
            if (ready.Count == 0 && time < tasks[byArrival[j]][0])
                time = tasks[byArrival[j]][0]; // CPU idles until the next arrival
            while (j < n && tasks[byArrival[j]][0] <= time)
            {
                int i = byArrival[j++];
                ready.Enqueue(i, (tasks[i][1], i));
            }
            int next = ready.Dequeue();
            time += tasks[next][1];
            result[k++] = next;
        }
        return result;
    }
}
