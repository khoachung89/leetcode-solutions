public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    private void Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra != rb) parent[ra] = rb;
    }

    public int LatestDayToCross(int row, int col, int[][] cells)
    {
        // replay the days backwards, turning water back into land, and union land cells;
        // two virtual nodes stand for the top row and the bottom row
        int n = row * col;
        int top = n, bottom = n + 1;
        parent = new int[n + 2];
        for (int i = 0; i < n + 2; i++) parent[i] = i;
        var land = new bool[n];
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        for (int day = cells.Length - 1; day >= 0; day--)
        {
            int r = cells[day][0] - 1, c = cells[day][1] - 1;
            int idx = r * col + c;
            land[idx] = true;
            if (r == 0) Union(idx, top);
            if (r == row - 1) Union(idx, bottom);
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < row && nc >= 0 && nc < col && land[nr * col + nc])
                    Union(idx, nr * col + nc);
            }
            if (Find(top) == Find(bottom)) return day;
        }
        return 0;
    }
}
