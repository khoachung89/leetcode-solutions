public class Solution
{
    private const long Size = 1_000_000;

    public bool IsEscapePossible(int[][] blocked, int[] source, int[] target)
    {
        var walls = new HashSet<long>(blocked.Select(b => b[0] * Size + b[1]));
        // b blocked cells can wall off at most b * (b - 1) / 2 cells (a diagonal across a corner).
        long limit = (long)blocked.Length * (blocked.Length - 1) / 2;
        // Both ends must be free: either could be the one that is trapped.
        return Escapes(walls, limit, source, target) && Escapes(walls, limit, target, source);
    }

    // True if `start` reaches `goal` or more than `limit` cells, so no wall can hold it.
    private static bool Escapes(HashSet<long> walls, long limit, int[] start, int[] goal)
    {
        long goalKey = goal[0] * Size + goal[1];
        var seen = new HashSet<long> { start[0] * Size + start[1] };
        var queue = new Queue<(long, long)>();
        queue.Enqueue((start[0], start[1]));
        long[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            for (int k = 0; k < 4; k++)
            {
                long nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nr >= Size || nc < 0 || nc >= Size) continue;
                long key = nr * Size + nc;
                if (walls.Contains(key) || seen.Contains(key)) continue;
                if (key == goalKey) return true;
                seen.Add(key);
                if (seen.Count > limit) return true;
                queue.Enqueue((nr, nc));
            }
        }
        return false;
    }
}
