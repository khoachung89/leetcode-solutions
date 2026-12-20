public class Solution
{
    public int MinimumVisitedCells(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        // rowNext[i][j]: smallest column >= j in row i not yet reached (n = none).
        // colNext[j][i]: smallest row >= i in column j not yet reached (m = none).
        var rowNext = new int[m][];
        for (int i = 0; i < m; i++) rowNext[i] = Enumerable.Range(0, n + 1).ToArray();
        var colNext = new int[n][];
        for (int j = 0; j < n; j++) colNext[j] = Enumerable.Range(0, m + 1).ToArray();

        int Find(int[] parent, int x)
        {
            int root = x;
            while (parent[root] != root) root = parent[root];
            while (parent[x] != root) { int next = parent[x]; parent[x] = root; x = next; }
            return root;
        }

        var dist = new int[m * n];
        var queue = new Queue<int>();
        void Reach(int i, int j, int d)
        {
            rowNext[i][j] = j + 1;
            colNext[j][i] = i + 1;
            dist[i * n + j] = d;
            queue.Enqueue(i * n + j);
        }

        Reach(0, 0, 1);
        while (queue.Count > 0)
        {
            int cell = queue.Dequeue();
            int i = cell / n, j = cell % n, d = dist[cell];
            if (i == m - 1 && j == n - 1) return d;
            int g = grid[i][j];
            int rowLimit = Math.Min(j + g, n - 1);
            for (int k = Find(rowNext[i], j + 1); k <= rowLimit; k = Find(rowNext[i], k + 1)) Reach(i, k, d + 1);
            int colLimit = Math.Min(i + g, m - 1);
            for (int k = Find(colNext[j], i + 1); k <= colLimit; k = Find(colNext[j], k + 1)) Reach(k, j, d + 1);
        }
        return -1;
    }
}
