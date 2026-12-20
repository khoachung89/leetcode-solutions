public class Solution
{
    public int[][] MatrixRankTransform(int[][] matrix)
    {
        int m = matrix.Length, n = matrix[0].Length;
        var byValue = new SortedDictionary<int, List<(int r, int c)>>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
            {
                int v = matrix[r][c];
                if (!byValue.TryGetValue(v, out var list)) byValue[v] = list = new List<(int, int)>();
                list.Add((r, c));
            }

        var rowMax = new int[m]; // largest rank already placed in each row
        var colMax = new int[n]; // largest rank already placed in each column
        var answer = new int[m][];
        for (int r = 0; r < m; r++) answer[r] = new int[n];
        var parent = new int[m + n];
        for (int i = 0; i < m + n; i++) parent[i] = i;

        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        foreach (var cells in byValue.Values)
        {
            // Union-find over row nodes 0..m-1 and column nodes m..m+n-1, for this value only.
            foreach (var (r, c) in cells)
            {
                int a = Find(r), b = Find(m + c);
                if (a != b) parent[a] = b;
            }
            // Each group of linked cells shares one rank: 1 + the largest rank seen in any of its rows/columns.
            var groupRank = new Dictionary<int, int>();
            foreach (var (r, c) in cells)
            {
                int root = Find(r);
                groupRank.TryGetValue(root, out int g);
                groupRank[root] = Math.Max(g, Math.Max(rowMax[r], colMax[c]));
            }
            foreach (var (r, c) in cells) answer[r][c] = groupRank[Find(r)] + 1;
            foreach (var (r, c) in cells)
            {
                rowMax[r] = colMax[c] = answer[r][c];
                parent[r] = r; // reset the touched nodes for the next value
                parent[m + c] = m + c;
            }
        }
        return answer;
    }
}
