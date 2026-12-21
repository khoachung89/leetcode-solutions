public class Solution
{
    public int MinCost(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        if (m == 1 && n == 1) return grid[0][0];
        const int INF = int.MaxValue / 2;
        int cells = m * n;
        var flat = grid.SelectMany(row => row).ToArray();
        int[] dr = { 0, 1, 0, -1 }, dc = { 1, 0, -1, 0 };
        // arrive[d][c] = cheapest cost to stand on c after a move in direction d
        var arrive = new int[4][];
        // ready[d][c] = cheapest cost to leave c in direction d
        var ready = new int[4][];
        for (int d = 0; d < 4; d++)
        {
            arrive[d] = Enumerable.Repeat(INF, cells).ToArray();
            ready[d] = Enumerable.Repeat(INF, cells).ToArray();
            ready[d][0] = flat[0];
        }
        for (int layer = 0; layer <= k; layer++)
        {
            if (layer > 0)
            {
                // one more turn: leave c in any direction other than the one we arrived with
                for (int c = 0; c < cells; c++)
                {
                    for (int d = 0; d < 4; d++)
                    {
                        int best = INF;
                        for (int e = 0; e < 4; e++) if (e != d && arrive[e][c] < best) best = arrive[e][c];
                        ready[d][c] = best;
                    }
                }
            }
            for (int d = 0; d < 4; d++)
            {
                var arr = arrive[d];
                var rd = ready[d];
                // sweep straight lines in direction d
                int outer = dr[d] == 0 ? m : n, inner = dr[d] == 0 ? n : m;
                bool forward = (dr[d] == 0 ? dc[d] : dr[d]) > 0;
                for (int a = 0; a < outer; a++)
                {
                    int run = INF;
                    for (int b0 = 0; b0 < inner; b0++)
                    {
                        int b = forward ? b0 : inner - 1 - b0;
                        int c = dr[d] == 0 ? a * n + b : b * n + a;
                        if (run < INF && run + flat[c] < arr[c]) arr[c] = run + flat[c];
                        run = Math.Min(arr[c], rd[c]);
                    }
                }
            }
        }
        int answer = INF;
        for (int d = 0; d < 4; d++) answer = Math.Min(answer, arrive[d][cells - 1]);
        return answer >= INF ? -1 : answer;
    }
}
