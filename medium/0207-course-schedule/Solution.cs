public class Solution
{
    public bool CanFinish(int numCourses, int[][] prerequisites)
    {
        var graph = new List<int>[numCourses]; // prerequisite -> courses that need it
        for (int i = 0; i < numCourses; i++) graph[i] = new List<int>();
        var indegree = new int[numCourses];
        foreach (var p in prerequisites)
        {
            graph[p[1]].Add(p[0]);
            indegree[p[0]]++;
        }
        var queue = new Queue<int>();
        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) queue.Enqueue(i);
        int taken = 0;
        while (queue.Count > 0)
        {
            int node = queue.Dequeue();
            taken++;
            foreach (int nxt in graph[node])
            {
                if (--indegree[nxt] == 0) queue.Enqueue(nxt);
            }
        }
        return taken == numCourses;
    }
}
