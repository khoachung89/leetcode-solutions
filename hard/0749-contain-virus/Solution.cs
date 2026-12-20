public class Solution
{
    public int ContainVirus(int[][] isInfected)
    {
        var g = isInfected;
        int m = g.Length, n = g[0].Length;
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int walls = 0;
        while (true)
        {
            var seen = new bool[m, n];
            var regions = new List<List<(int r, int c)>>();
            var threats = new List<HashSet<int>>(); // threatened healthy cells, encoded as r * n + c
            var needs = new List<int>();
            for (int r = 0; r < m; r++)
            {
                for (int c = 0; c < n; c++)
                {
                    if (g[r][c] != 1 || seen[r, c]) continue;
                    var cells = new List<(int r, int c)>();
                    var threat = new HashSet<int>();
                    int need = 0;
                    seen[r, c] = true;
                    var stack = new Stack<(int, int)>();
                    stack.Push((r, c));
                    while (stack.Count > 0)
                    {
                        var (x, y) = stack.Pop();
                        cells.Add((x, y));
                        for (int d = 0; d < 4; d++)
                        {
                            int a = x + dr[d], b = y + dc[d];
                            if (a < 0 || a >= m || b < 0 || b >= n) continue;
                            if (g[a][b] == 1 && !seen[a, b])
                            {
                                seen[a, b] = true;
                                stack.Push((a, b));
                            }
                            else if (g[a][b] == 0)
                            {
                                threat.Add(a * n + b);
                                need++; // one wall per infected-healthy edge
                            }
                        }
                    }
                    regions.Add(cells);
                    threats.Add(threat);
                    needs.Add(need);
                }
            }
            if (regions.Count == 0) break;
            int worst = 0;
            for (int i = 1; i < regions.Count; i++)
            {
                if (threats[i].Count > threats[worst].Count) worst = i;
            }
            if (threats[worst].Count == 0) break;
            walls += needs[worst];
            foreach (var (x, y) in regions[worst]) g[x][y] = 2; // quarantined for good
            for (int i = 0; i < threats.Count; i++)
            {
                if (i == worst) continue;
                foreach (int code in threats[i]) g[code / n][code % n] = 1;
            }
        }
        return walls;
    }
}
