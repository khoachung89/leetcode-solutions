public class Solution
{
    public int ClosestMeetingNode(int[] edges, int node1, int node2)
    {
        int n = edges.Length;
        int[] d1 = Distances(edges, node1), d2 = Distances(edges, node2);
        int best = n + 1, answer = -1;
        for (int i = 0; i < n; i++)
        {
            if (d1[i] != -1 && d2[i] != -1)
            {
                int worst = Math.Max(d1[i], d2[i]);
                if (worst < best) { best = worst; answer = i; }
            }
        }
        return answer;
    }

    // Walk the single path out of start; stop at a dead end or a repeat.
    private static int[] Distances(int[] edges, int start)
    {
        var dist = new int[edges.Length];
        Array.Fill(dist, -1);
        int d = 0, u = start;
        while (u != -1 && dist[u] == -1)
        {
            dist[u] = d++;
            u = edges[u];
        }
        return dist;
    }
}
