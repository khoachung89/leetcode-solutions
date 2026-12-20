public class Solution
{
    public int SecondMinimum(int n, int[][] edges, int time, int change)
    {
        var graph = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) graph[i] = new List<int>();
        foreach (var e in edges)
        {
            graph[e[0]].Add(e[1]);
            graph[e[1]].Add(e[0]);
        }

        // Every edge costs the same, so the second fastest trip is the one with the
        // second smallest number of edges. BFS keeps the two smallest distinct counts.
        var first = new int[n + 1];
        var second = new int[n + 1];
        Array.Fill(first, int.MaxValue);
        Array.Fill(second, int.MaxValue);
        first[1] = 0;
        var queue = new Queue<(int Node, int Steps)>();
        queue.Enqueue((1, 0));
        while (queue.Count > 0)
        {
            var (node, steps) = queue.Dequeue();
            int nxt = steps + 1;
            foreach (int v in graph[node])
            {
                if (nxt < first[v])
                {
                    first[v] = nxt;
                    queue.Enqueue((v, nxt));
                }
                else if (first[v] < nxt && nxt < second[v])
                {
                    second[v] = nxt;
                    queue.Enqueue((v, nxt));
                }
            }
        }

        // Replay the trip: wait for green whenever we stand at a red light.
        int t = 0;
        for (int i = 0; i < second[n]; i++)
        {
            if ((t / change) % 2 == 1) t = (t / change + 1) * change;
            t += time;
        }
        return t;
    }
}
