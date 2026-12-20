public class Solution
{
    public int[] MaxPoints(int[][] grid, int[] queries)
    {
        int m = grid.Length, n = grid[0].Length;
        var order = Enumerable.Range(0, queries.Length).OrderBy(i => queries[i]).ToArray();
        var answer = new int[queries.Length];
        var seen = new bool[m, n];
        var heap = new PriorityQueue<(int r, int c), int>();
        heap.Enqueue((0, 0), grid[0][0]);
        seen[0, 0] = true;
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int count = 0;
        foreach (int qi in order)
        {
            int q = queries[qi];
            while (heap.TryPeek(out var cell, out int value) && value < q)
            {
                heap.Dequeue();
                count++;
                for (int d = 0; d < 4; d++)
                {
                    int nr = cell.r + dr[d], nc = cell.c + dc[d];
                    if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr, nc]) continue;
                    seen[nr, nc] = true;
                    heap.Enqueue((nr, nc), grid[nr][nc]);
                }
            }
            answer[qi] = count;
        }
        return answer;
    }
}
