public class Solution
{
    public int MinimumTime(int n, int[][] relations, int[] time)
    {
        var graph = new List<int>[n];
        for (int i = 0; i < n; i++) graph[i] = new List<int>();
        var indegree = new int[n];
        foreach (var r in relations)
        {
            graph[r[0] - 1].Add(r[1] - 1);
            indegree[r[1] - 1]++;
        }

        // start[v]: earliest moment course v can begin (all prerequisites finished)
        var start = new int[n];
        var queue = new Queue<int>();
        for (int v = 0; v < n; v++) if (indegree[v] == 0) queue.Enqueue(v);
        int answer = 0;
        while (queue.Count > 0)
        {
            int v = queue.Dequeue();
            int finish = start[v] + time[v];
            answer = Math.Max(answer, finish);
            foreach (int w in graph[v])
            {
                start[w] = Math.Max(start[w], finish);
                if (--indegree[w] == 0) queue.Enqueue(w);
            }
        }
        return answer;
    }
}
