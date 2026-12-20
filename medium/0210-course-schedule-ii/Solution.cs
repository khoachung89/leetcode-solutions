public class Solution
{
    public int[] FindOrder(int numCourses, int[][] prerequisites)
    {
        var graph = new List<int>[numCourses]; // prerequisite -> courses that need it
        for (int i = 0; i < numCourses; i++) graph[i] = new List<int>();
        var indegree = new int[numCourses];
        foreach (var p in prerequisites)
        {
            graph[p[1]].Add(p[0]);
            indegree[p[0]]++;
        }
        var order = new int[numCourses]; // doubles as the BFS queue
        int tail = 0, head = 0;
        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) order[tail++] = i;
        while (head < tail)
        {
            int node = order[head++];
            foreach (int nxt in graph[node])
            {
                if (--indegree[nxt] == 0) order[tail++] = nxt;
            }
        }
        return tail == numCourses ? order : Array.Empty<int>();
    }
}
