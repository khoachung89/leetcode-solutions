public class Solution
{
    private static readonly int[] Dr = { 1, 2, 2, 1, -1, -2, -2, -1 };
    private static readonly int[] Dc = { 2, 1, -1, -2, -2, -1, 1, 2 };

    public double KnightProbability(int n, int k, int row, int column)
    {
        // prob[r, c]: chance that the knight is on (r, c) after the moves made so far
        var prob = new double[n, n];
        prob[row, column] = 1.0;
        for (int step = 0; step < k; step++)
        {
            var nxt = new double[n, n];
            for (int r = 0; r < n; r++)
                for (int c = 0; c < n; c++)
                {
                    double p = prob[r, c];
                    if (p == 0.0) continue;
                    double share = p / 8; // each of the 8 moves is equally likely
                    for (int d = 0; d < 8; d++)
                    {
                        int nr = r + Dr[d], nc = c + Dc[d];
                        if (nr >= 0 && nr < n && nc >= 0 && nc < n) nxt[nr, nc] += share; // off-board moves are lost
                    }
                }
            prob = nxt;
        }
        double total = 0;
        foreach (double p in prob) total += p;
        return total;
    }
}
