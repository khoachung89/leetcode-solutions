public class Solution
{
    public double MaxProbability(int n, int[][] edges, double[] succProb, int start_node, int end_node)
    {
        var graph = new List<(int to, double p)>[n];
        for (int i = 0; i < n; i++) graph[i] = new List<(int, double)>();
        for (int i = 0; i < edges.Length; i++)
        {
            int a = edges[i][0], b = edges[i][1];
            graph[a].Add((b, succProb[i]));
            graph[b].Add((a, succProb[i]));
        }

        var best = new double[n];
        best[start_node] = 1.0;
        // PriorityQueue is a min-heap, so use the negated probability as priority.
        var heap = new PriorityQueue<(int node, double prob), double>();
        heap.Enqueue((start_node, 1.0), -1.0);
        while (heap.Count > 0)
        {
            var (u, prob) = heap.Dequeue();
            if (u == end_node) return prob; // first pop of the target is final
            if (prob < best[u]) continue;   // stale entry
            foreach (var (v, p) in graph[u])
            {
                double cand = prob * p;
                if (cand > best[v])
                {
                    best[v] = cand;
                    heap.Enqueue((v, cand), -cand);
                }
            }
        }
        return 0.0;
    }
}
