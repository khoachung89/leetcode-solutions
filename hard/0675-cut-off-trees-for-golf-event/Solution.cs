public class Solution
{
    public int CutOffTree(IList<IList<int>> forest)
    {
        int rows = forest.Count, cols = forest[0].Count;
        // The cutting order is fixed: trees from shortest to tallest.
        var trees = new List<(int h, int r, int c)>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (forest[r][c] > 1) trees.Add((forest[r][c], r, c));
        trees.Sort((a, b) => a.h.CompareTo(b.h));

        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        // Fewest moves from (sr, sc) to (tr, tc) avoiding 0 cells, or -1.
        int Steps(int sr, int sc, int tr, int tc)
        {
            if (sr == tr && sc == tc) return 0;
            var seen = new bool[rows, cols];
            seen[sr, sc] = true;
            var queue = new Queue<(int r, int c, int d)>();
            queue.Enqueue((sr, sc, 0));
            while (queue.Count > 0)
            {
                var (r, c, d) = queue.Dequeue();
                for (int k = 0; k < 4; k++)
                {
                    int nr = r + dr[k], nc = c + dc[k];
                    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || seen[nr, nc] || forest[nr][nc] == 0) continue;
                    if (nr == tr && nc == tc) return d + 1;
                    seen[nr, nc] = true;
                    queue.Enqueue((nr, nc, d + 1));
                }
            }
            return -1;
        }

        int total = 0, cr = 0, cc = 0;
        foreach (var (_, tr, tc) in trees)
        {
            int d = Steps(cr, cc, tr, tc);
            if (d < 0) return -1;
            total += d;
            cr = tr; // the tree becomes a 1 cell; we can still walk on it
            cc = tc;
        }
        return total;
    }
}
