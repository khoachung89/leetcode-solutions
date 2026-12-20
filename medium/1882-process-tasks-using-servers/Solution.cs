public class Solution
{
    public int[] AssignTasks(int[] servers, int[] tasks)
    {
        var free = new PriorityQueue<int, (int w, int i)>(); // server index by (weight, index)
        var busy = new PriorityQueue<int, long>();           // server index by the time it becomes free
        for (int i = 0; i < servers.Length; i++) free.Enqueue(i, (servers[i], i));
        var ans = new int[tasks.Length];
        long t = 0;
        for (int j = 0; j < tasks.Length; j++)
        {
            t = Math.Max(t, j); // task j arrives at second j
            if (free.Count == 0)
            {
                busy.TryPeek(out _, out long first);
                t = Math.Max(t, first); // jump to the first release
            }
            while (busy.TryPeek(out int s, out long ft) && ft <= t)
            {
                busy.Dequeue();
                free.Enqueue(s, (servers[s], s));
            }
            int server = free.Dequeue();
            ans[j] = server;
            busy.Enqueue(server, t + tasks[j]);
        }
        return ans;
    }
}
