public class Solution
{
    public int MinCostConnectPoints(int[][] points)
    {
        int n = points.Length;
        var dist = new int[n]; // cheapest edge from the tree to each point
        var inTree = new bool[n];
        Array.Fill(dist, int.MaxValue);
        dist[0] = 0;
        int total = 0;
        for (int step = 0; step < n; step++)
        {
            // Pick the closest point not yet in the tree (dense Prim, no heap).
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!inTree[i] && (u == -1 || dist[i] < dist[u])) u = i;
            inTree[u] = true;
            total += dist[u];
            int ux = points[u][0], uy = points[u][1];
            for (int v = 0; v < n; v++)
            {
                if (inTree[v]) continue;
                int d = Math.Abs(points[v][0] - ux) + Math.Abs(points[v][1] - uy);
                if (d < dist[v]) dist[v] = d;
            }
        }
        return total;
    }
}
