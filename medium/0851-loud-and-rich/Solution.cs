public class Solution
{
    public int[] LoudAndRich(int[][] richer, int[] quiet)
    {
        int n = quiet.Length;
        var poorer = new List<int>[n]; // edge a -> b: a has more money than b
        for (int i = 0; i < n; i++) poorer[i] = new List<int>();
        var indegree = new int[n];
        foreach (var e in richer)
        {
            poorer[e[0]].Add(e[1]);
            indegree[e[1]]++;
        }
        var answer = new int[n]; // quietest person known to be at least as rich
        for (int i = 0; i < n; i++) answer[i] = i;
        var queue = new Queue<int>();
        for (int v = 0; v < n; v++) if (indegree[v] == 0) queue.Enqueue(v);
        // Kahn's order: a person is processed only after everyone richer than them
        while (queue.Count > 0)
        {
            int a = queue.Dequeue();
            foreach (int b in poorer[a])
            {
                if (quiet[answer[a]] < quiet[answer[b]]) answer[b] = answer[a];
                if (--indegree[b] == 0) queue.Enqueue(b);
            }
        }
        return answer;
    }
}
