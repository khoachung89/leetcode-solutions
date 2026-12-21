public class Solution
{
    public int MaxCollectedFruits(int[][] fruits)
    {
        int n = fruits.Length;
        // the child from (0, 0) has exactly n-1 moves, so it must walk the diagonal
        int total = 0;
        for (int i = 0; i < n; i++) total += fruits[i][i];
        return total + BestUpper(n, (i, j) => fruits[i][j]) + BestUpper(n, (i, j) => fruits[j][i]);
    }

    // child from (0, n-1) moving down (get reads the grid, maybe transposed);
    // it stays strictly above the diagonal and can be at column j only if j >= n-1-i
    private static int BestUpper(int n, Func<int, int, int> get)
    {
        const int NEG = int.MinValue / 2;
        var prev = new int[n];
        Array.Fill(prev, NEG);
        prev[n - 1] = get(0, n - 1);
        for (int i = 1; i < n - 1; i++)
        {
            var cur = new int[n];
            Array.Fill(cur, NEG);
            for (int j = Math.Max(i + 1, n - 1 - i); j < n; j++)
            {
                int b = Math.Max(prev[j - 1], prev[j]);
                if (j + 1 < n) b = Math.Max(b, prev[j + 1]);
                cur[j] = b + get(i, j);
            }
            prev = cur;
        }
        return prev[n - 1];
    }
}
